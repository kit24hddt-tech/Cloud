export default function ArchitectureDiagram() {
  const box = { rx: 10, strokeWidth: 1.5 } as const;
  return (
    <div className="diagram">
      <svg viewBox="0 0 900 470" role="img" aria-labelledby="arch-t arch-d" fontFamily="system-ui, sans-serif" fontSize="13">
        <title id="arch-t">Three-tier Azure architecture for ISMT College</title>
        <desc id="arch-d">
          Internet traffic reaches an Application Gateway in a public subnet, which balances requests across a VM Scale Set in the web
          subnet. The web tier calls the application tier subnet, which talks to a PostgreSQL database in the data subnet. A NAT gateway
          gives the private subnets outbound internet access.
        </desc>

        {/* VNet */}
        <rect x="20" y="20" width="860" height="430" rx="16" fill="#fbf8f1" stroke="#0f1f3d" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="36" y="44" fontWeight="700" fill="#0f1f3d">Virtual Network  10.0.0.0/16  (Azure region: Central India)</text>

        {/* Internet */}
        <rect x="0" y="0" width="0" height="0" />
        <g>
          <ellipse cx="90" cy="230" rx="52" ry="34" fill="#0f1f3d" />
          <text x="90" y="235" textAnchor="middle" fill="#fff" fontWeight="700">Internet</text>
        </g>

        {/* Subnet columns */}
        {/* AppGW */}
        <rect x="170" y="70" width="150" height="350" {...box} fill="#fff" stroke="#d97a0b" />
        <text x="245" y="92" textAnchor="middle" fontWeight="700" fill="#a85c04">snet-appgw</text>
        <text x="245" y="108" textAnchor="middle" fill="#5d6679" fontSize="11">10.0.0.0/24 · public</text>
        <rect x="190" y="180" width="110" height="80" {...box} fill="#d97a0b" stroke="#a85c04" />
        <text x="245" y="214" textAnchor="middle" fill="#fff" fontWeight="700">Application</text>
        <text x="245" y="232" textAnchor="middle" fill="#fff" fontWeight="700">Gateway</text>
        <text x="245" y="250" textAnchor="middle" fill="#fff" fontSize="11">L7 load balancer</text>

        {/* Web */}
        <rect x="350" y="70" width="170" height="350" {...box} fill="#fff" stroke="#0f1f3d" />
        <text x="435" y="92" textAnchor="middle" fontWeight="700">snet-web</text>
        <text x="435" y="108" textAnchor="middle" fill="#5d6679" fontSize="11">10.0.1.0/24 · tier 1 · private</text>
        <rect x="368" y="130" width="134" height="150" {...box} fill="#eef2fa" stroke="#2a3a5c" />
        <text x="435" y="150" textAnchor="middle" fontWeight="700" fill="#0f1f3d" fontSize="12">VM Scale Set</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="382" y={162 + i * 36} width="106" height="28" rx="6" fill="#0f1f3d" />
            <text x="435" y={180 + i * 36} textAnchor="middle" fill="#fff" fontSize="11">Next.js · instance {i + 1}</text>
          </g>
        ))}
        <text x="435" y="302" textAnchor="middle" fill="#5d6679" fontSize="11">Autoscale 2 → 5 on CPU</text>
        <text x="435" y="318" textAnchor="middle" fill="#5d6679" fontSize="11">NSG: allow 3000 from AppGW</text>

        {/* App */}
        <rect x="550" y="70" width="140" height="350" {...box} fill="#fff" stroke="#0f1f3d" />
        <text x="620" y="92" textAnchor="middle" fontWeight="700">snet-app</text>
        <text x="620" y="108" textAnchor="middle" fill="#5d6679" fontSize="11">10.0.2.0/24 · tier 2</text>
        <rect x="568" y="180" width="104" height="80" {...box} fill="#eef2fa" stroke="#2a3a5c" />
        <text x="620" y="214" textAnchor="middle" fontWeight="700" fill="#0f1f3d">Business</text>
        <text x="620" y="232" textAnchor="middle" fontWeight="700" fill="#0f1f3d">logic / APIs</text>
        <text x="620" y="250" textAnchor="middle" fill="#5d6679" fontSize="11">port 8080</text>
        <text x="620" y="302" textAnchor="middle" fill="#5d6679" fontSize="11">NSG: allow from web</text>

        {/* Data */}
        <rect x="720" y="70" width="140" height="350" {...box} fill="#fff" stroke="#b3202e" />
        <text x="790" y="92" textAnchor="middle" fontWeight="700" fill="#b3202e">snet-data</text>
        <text x="790" y="108" textAnchor="middle" fill="#5d6679" fontSize="11">10.0.3.0/24 · tier 3</text>
        <ellipse cx="790" cy="200" rx="46" ry="12" fill="#b3202e" />
        <rect x="744" y="200" width="92" height="50" fill="#b3202e" />
        <ellipse cx="790" cy="250" rx="46" ry="12" fill="#8c1822" />
        <text x="790" y="232" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="12">PostgreSQL</text>
        <text x="790" y="302" textAnchor="middle" fill="#5d6679" fontSize="11">NSG: 5432 from app</text>
        <text x="790" y="318" textAnchor="middle" fill="#5d6679" fontSize="11">No internet access</text>

        {/* Arrows */}
        <defs>
          <marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0f1f3d" />
          </marker>
        </defs>
        <g stroke="#0f1f3d" strokeWidth="2" fill="none" markerEnd="url(#ar)">
          <path d="M142 230 H188" />
          <path d="M300 220 H366" />
          <path d="M504 220 H566" />
          <path d="M674 220 H742" />
        </g>
        <text x="165" y="222" textAnchor="middle" fontSize="11" fill="#5d6679">80/443</text>

        {/* NAT */}
        <rect x="350" y="360" width="340" height="44" rx="10" fill="#1d7a4a" />
        <text x="520" y="379" textAnchor="middle" fill="#fff" fontWeight="700">NAT Gateway · static public IP</text>
        <text x="520" y="395" textAnchor="middle" fill="#dff3e8" fontSize="11">Outbound-only access for web and app subnets</text>
        <path d="M520 360 V330" stroke="#1d7a4a" strokeWidth="2" strokeDasharray="4 3" />
      </svg>
    </div>
  );
}
