# ISMT College website (Next.js) - Unit 28 Cloud Computing

A Next.js 16 (App Router, TypeScript) college website built to be hosted on Azure in a three-tier architecture.
Sample content only; not the official college website.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build, exactly as it runs on Azure:

```bash
npm run build
cp -r .next/static .next/standalone/.next/static
PORT=3000 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```

## Pages and endpoints

| Route | Purpose |
|---|---|
| `/`, `/about`, `/programs`, `/admissions`, `/notices`, `/contact` | College site |
| `/cloud` | Live panel showing which server instance answered, plus the architecture diagram |
| `/api/health` | Application Gateway health probe |
| `/api/info` | Hostname, CPU load, memory (proves load balancing) |
| `/api/stress?key=...&seconds=N` | Demo CPU load to trigger autoscale. Needs `ENABLE_STRESS=true` and `STRESS_KEY` |
| `/api/contact` | Enquiry form (validates, logs to journal; swap for the database tier) |

## Deploy to Azure (three-tier, as the brief requires)

1. Push this folder to a **public GitHub repo** (instances clone it through the NAT gateway).
2. Open **Azure Cloud Shell (Bash)**, upload or clone the repo, then:

```bash
REPO_URL=https://github.com/<your-user>/ismt-college.git bash deploy/azure-setup.sh
```

This creates, in order: resource group, 4 NSGs, VNet with 4 subnets, NAT gateway, Application Gateway,
VM Scale Set (Ubuntu, Node 22, systemd), and a CPU autoscale rule (2 to 5 instances).
After about 8 minutes open the printed `http://<ip>` and `/cloud`.

### Evidence to screenshot for your report
- VNet and subnets, NAT gateway attached to `snet-web`/`snet-app`, NSG rules
- Application Gateway backend health (healthy)
- VMSS instances list, and `/cloud` showing different hostnames after refreshes
- Autoscale: run the stress command the script prints, then screenshot the instance count growing and later shrinking

### After the demo
Set `ENABLE_STRESS=false` (or remove `api/stress`) and run `az group delete -n rg-ismt-cloudpulse --yes --no-wait` to stop charges.

## Cheaper alternative (no VMs)
Azure App Service (Linux, Node 22) deploys this same app from GitHub and scales out too, but it does not demonstrate the
VNet / NAT gateway / scale set tasks in the brief, so use the script above for the assignment.
