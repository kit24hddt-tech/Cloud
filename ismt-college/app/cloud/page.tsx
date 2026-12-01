import type { Metadata } from "next";
import LiveStatus from "../components/LiveStatus";
import ArchitectureDiagram from "../components/ArchitectureDiagram";

export const metadata: Metadata = { title: "Cloud status" };

const resources = [
  ["Virtual Network", "vnet-ismt", "Private network 10.0.0.0/16 holding all four subnets."],
  ["Subnets", "snet-appgw, snet-web, snet-app, snet-data", "Public entry, presentation tier, logic tier and data tier, each with its own NSG."],
  ["NAT Gateway", "natgw-ismt", "Outbound internet for private subnets through one static public IP."],
  ["Network Security Groups", "nsg-appgw, nsg-web, nsg-app, nsg-data", "Each tier only accepts traffic from the tier directly above it."],
  ["Application Gateway", "agw-ismt (Standard_v2)", "Layer-7 load balancer with health probe on /api/health."],
  ["VM Scale Set", "vmss-ismt-web", "Ubuntu instances running this Next.js site as a systemd service."],
  ["Autoscale", "autoscale-ismt-web", "Add one instance above 70% CPU, remove one below 30%. Min 2, max 5."],
];

export default function Cloud() {
  return (
    <>
      <section className="wrap page-head">
        <span className="eyebrow">Platform</span>
        <h1>Live cloud status</h1>
        <p className="lead">
          This page is served by a VM Scale Set on Microsoft Azure. Reload it a few times and watch the instance name change
          as the Application Gateway balances requests.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <LiveStatus />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="section-head">
            <h2>Three-tier architecture</h2>
            <p>The only public component is the Application Gateway. Servers and the database have private addresses only.</p>
          </div>
          <ArchitectureDiagram />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Azure resources</h2></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Component</th><th>Name</th><th>Role</th></tr></thead>
              <tbody>
                {resources.map(([a, b, c]) => (
                  <tr key={a}><td><strong>{a}</strong></td><td><code>{b}</code></td><td>{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
