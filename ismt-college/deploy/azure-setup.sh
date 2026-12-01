#!/usr/bin/env bash
# Builds the full three-tier ISMT College platform on Azure with the Azure CLI.
# Run from Azure Cloud Shell (Bash) or any machine with `az login` done.
#
#   REPO_URL=https://github.com/<you>/ismt-college.git bash deploy/azure-setup.sh
#
# Take a screenshot after each numbered step in the portal - they are your report evidence.
set -euo pipefail

: "${REPO_URL:?Set REPO_URL to the public Git URL of this project}"

LOCATION="${LOCATION:-centralindia}"
RG="${RG:-rg-ismt-cloudpulse}"
VNET="vnet-ismt"
STRESS_KEY="$(openssl rand -hex 8)"

echo "== 1. Resource group"
az group create -n "$RG" -l "$LOCATION" -o none

echo "== 2. Network security groups (one per tier)"
for n in appgw web app data; do az network nsg create -g "$RG" -n "nsg-$n" -l "$LOCATION" -o none; done

# Application Gateway v2 subnet: internet 80/443 + required management ports
az network nsg rule create -g "$RG" --nsg-name nsg-appgw -n allow-http-https --priority 100 \
  --direction Inbound --access Allow --protocol Tcp --source-address-prefixes Internet \
  --destination-port-ranges 80 443 -o none
az network nsg rule create -g "$RG" --nsg-name nsg-appgw -n allow-gwmanager --priority 110 \
  --direction Inbound --access Allow --protocol Tcp --source-address-prefixes GatewayManager \
  --destination-port-ranges 65200-65535 -o none
az network nsg rule create -g "$RG" --nsg-name nsg-appgw -n allow-azlb --priority 120 \
  --direction Inbound --access Allow --protocol "*" --source-address-prefixes AzureLoadBalancer \
  --destination-port-ranges "*" -o none

# Web tier: only the gateway subnet may reach the Next.js port. No SSH from the internet.
az network nsg rule create -g "$RG" --nsg-name nsg-web -n allow-from-appgw --priority 100 \
  --direction Inbound --access Allow --protocol Tcp --source-address-prefixes 10.0.0.0/24 \
  --destination-port-ranges 3000 -o none

# App tier: only the web tier
az network nsg rule create -g "$RG" --nsg-name nsg-app -n allow-from-web --priority 100 \
  --direction Inbound --access Allow --protocol Tcp --source-address-prefixes 10.0.1.0/24 \
  --destination-port-ranges 8080 -o none

# Data tier: only the app tier, PostgreSQL port
az network nsg rule create -g "$RG" --nsg-name nsg-data -n allow-from-app --priority 100 \
  --direction Inbound --access Allow --protocol Tcp --source-address-prefixes 10.0.2.0/24 \
  --destination-port-ranges 5432 -o none

echo "== 3. Virtual network + four subnets"
az network vnet create -g "$RG" -n "$VNET" -l "$LOCATION" --address-prefixes 10.0.0.0/16 \
  --subnet-name snet-appgw --subnet-prefixes 10.0.0.0/24 --network-security-group nsg-appgw -o none
az network vnet subnet create -g "$RG" --vnet-name "$VNET" -n snet-web  --address-prefixes 10.0.1.0/24 --network-security-group nsg-web  -o none
az network vnet subnet create -g "$RG" --vnet-name "$VNET" -n snet-app  --address-prefixes 10.0.2.0/24 --network-security-group nsg-app  -o none
az network vnet subnet create -g "$RG" --vnet-name "$VNET" -n snet-data --address-prefixes 10.0.3.0/24 --network-security-group nsg-data -o none

echo "== 4. NAT gateway for outbound access from the private web and app subnets"
az network public-ip create -g "$RG" -n pip-natgw-ismt --sku Standard --allocation-method Static -l "$LOCATION" -o none
az network nat gateway create -g "$RG" -n natgw-ismt --public-ip-addresses pip-natgw-ismt \
  --idle-timeout 10 -l "$LOCATION" -o none
az network vnet subnet update -g "$RG" --vnet-name "$VNET" -n snet-web --nat-gateway natgw-ismt -o none
az network vnet subnet update -g "$RG" --vnet-name "$VNET" -n snet-app --nat-gateway natgw-ismt -o none

echo "== 5. Application Gateway (Layer-7 load balancer, public entry point)"
az network public-ip create -g "$RG" -n pip-agw-ismt --sku Standard --allocation-method Static -l "$LOCATION" -o none
az network application-gateway create -g "$RG" -n agw-ismt -l "$LOCATION" \
  --sku Standard_v2 --capacity 2 --priority 100 \
  --vnet-name "$VNET" --subnet snet-appgw --public-ip-address pip-agw-ismt \
  --frontend-port 80 --http-settings-port 3000 --http-settings-protocol Http -o none

# Health probe so unhealthy instances are removed from rotation
az network application-gateway probe create -g "$RG" --gateway-name agw-ismt -n probe-health \
  --protocol Http --host 127.0.0.1 --path /api/health --port 3000 \
  --interval 15 --timeout 10 --threshold 3 -o none
az network application-gateway http-settings update -g "$RG" --gateway-name agw-ismt \
  -n appGatewayBackendHttpSettings --probe probe-health -o none

echo "== 6. VM Scale Set in the web subnet (no public IPs), bootstrapped with cloud-init"
sed -e "s|__REPO_URL__|$REPO_URL|g" -e "s|__STRESS_KEY__|$STRESS_KEY|g" -e "s|__REGION__|$LOCATION|g" \
  "$(dirname "$0")/cloud-init.yaml" > /tmp/ismt-cloud-init.yaml

az vmss create -g "$RG" -n vmss-ismt-web -l "$LOCATION" \
  --image Ubuntu2204 --vm-sku Standard_B2s \
  --orchestration-mode Uniform --instance-count 2 --upgrade-policy-mode Automatic \
  --admin-username azureuser --generate-ssh-keys \
  --vnet-name "$VNET" --subnet snet-web \
  --app-gateway agw-ismt --backend-pool-name appGatewayBackendPool \
  --public-ip-address "" --nsg "" \
  --custom-data /tmp/ismt-cloud-init.yaml -o none

echo "== 7. Autoscale: 2 to 5 instances on average CPU"
VMSS_ID=$(az vmss show -g "$RG" -n vmss-ismt-web --query id -o tsv)
az monitor autoscale create -g "$RG" -n autoscale-ismt-web --resource "$VMSS_ID" \
  --min-count 2 --max-count 5 --count 2 -o none
az monitor autoscale rule create -g "$RG" --autoscale-name autoscale-ismt-web \
  --condition "Percentage CPU > 70 avg 5m" --scale out 1 -o none
az monitor autoscale rule create -g "$RG" --autoscale-name autoscale-ismt-web \
  --condition "Percentage CPU < 30 avg 5m" --scale in 1 -o none

IP=$(az network public-ip show -g "$RG" -n pip-agw-ismt --query ipAddress -o tsv)
cat > .azure-demo.env <<EOF
SITE_URL=http://$IP
STRESS_KEY=$STRESS_KEY
EOF

cat <<EOF

DONE. Allow ~5-8 minutes for the instances to build the site.
  Website:     http://$IP
  Health:      http://$IP/api/health
  Cloud page:  http://$IP/cloud
  Stress key:  $STRESS_KEY   (saved in .azure-demo.env - do not commit it)

Autoscale demo (run from Cloud Shell, then watch the instance count in the portal):
  for i in \$(seq 1 12); do curl -s "http://$IP/api/stress?key=$STRESS_KEY&seconds=300" & done

Clean up to stop charges:  az group delete -n $RG --yes --no-wait
EOF
