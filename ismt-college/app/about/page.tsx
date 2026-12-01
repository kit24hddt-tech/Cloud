import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

const values = [
  { t: "Practice first", d: "Every unit ends in something built, configured or deployed, not just examined." },
  { t: "Industry aligned", d: "Briefs are written with partner companies, including cloud service providers in Kathmandu." },
  { t: "Open to everyone", d: "Scholarships, flexible learning and online services lower the barriers to study." },
];

export default function About() {
  return (
    <>
      <section className="wrap page-head">
        <span className="eyebrow">About</span>
        <h1>A college shaped by the cloud</h1>
        <p className="lead">
          ISMT College is moving its services from on-premises servers to the cloud, so students and staff get
          faster, more reliable access wherever they are.
        </p>
      </section>

      <section className="section">
        <div className="wrap grid grid-3">
          {values.map((v) => (
            <div className="card" key={v.t}>
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="section-head">
            <h2>Our cloud migration</h2>
            <p>
              In partnership with Cloud Pulse Pvt Ltd., the college website now runs on Microsoft Azure across
              multiple servers behind a load balancer, with capacity that grows automatically at busy times such as
              admissions season.
            </p>
          </div>
          <div className="grid grid-3">
            <div className="card"><h3>Always available</h3><p>Traffic is spread across several instances, so one server failing does not take the site down.</p></div>
            <div className="card"><h3>Elastic</h3><p>Instances are added when demand rises and removed when it falls, so the college only pays for what it uses.</p></div>
            <div className="card"><h3>Secure by design</h3><p>Servers sit in private subnets with no public addresses. Only the gateway faces the internet.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
