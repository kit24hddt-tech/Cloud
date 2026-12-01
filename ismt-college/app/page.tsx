import Link from "next/link";
import { programs, notices, stats, steps } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Kathmandu · Est. for the cloud era</span>
            <h1>
              Learning that is <em>built to scale</em>.
            </h1>
            <p className="lead">
              ISMT College prepares students for careers in computing, business and data, with
              teaching that mirrors how modern organisations actually work: online, always on and
              ready to grow.
            </p>
            <div className="hero-actions">
              <Link href="/programs" className="btn">Explore programmes</Link>
              <Link href="/admissions" className="btn btn-ghost">How to apply</Link>
            </div>
          </div>
          <aside className="hero-card" aria-label="Key dates">
            <h3>Key dates</h3>
            <ul>
              <li><span>Applications close</span><span>15 Dec 2026</span></li>
              <li><span>Counselling week</span><span>4 – 8 Jan 2027</span></li>
              <li><span>Orientation</span><span>18 Jan 2027</span></li>
              <li><span>Classes begin</span><span>25 Jan 2027</span></li>
            </ul>
          </aside>
        </div>
      </section>

      <div className="wrap">
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Programmes for what comes next</h2>
            <p>From a two-year diploma to a postgraduate degree, each route is built around practical projects.</p>
          </div>
          <div className="grid grid-2">
            {programs.map((p) => (
              <article className="card" key={p.slug}>
                <span className="meta">{p.level} · {p.length}</span>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="section-head">
            <h2>Four steps to enrol</h2>
            <p>A simple, online-first admissions process.</p>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <b>{s.n}</b>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Latest notices</h2>
          </div>
          <ul className="notice-list">
            {notices.slice(0, 4).map((n) => (
              <li key={n.title}>
                <time dateTime={n.date}>{new Date(n.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</time>
                <span className="tag">{n.tag}</span>
                <span>{n.title}</span>
              </li>
            ))}
          </ul>
          <p><Link href="/notices"><strong>All notices →</strong></Link></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta">
            <h2>Ready to start your application?</h2>
            <Link href="/admissions#enquire" className="btn btn-light">Send an enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
