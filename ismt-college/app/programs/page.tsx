import type { Metadata } from "next";
import Link from "next/link";
import { programs } from "@/lib/data";

export const metadata: Metadata = { title: "Programmes" };

export default function Programs() {
  return (
    <>
      <section className="wrap page-head">
        <span className="eyebrow">Programmes</span>
        <h1>Find your route</h1>
        <p className="lead">Four programmes across computing, business and data. Entry requirements are confirmed during counselling.</p>
      </section>
      <section className="section">
        <div className="wrap grid grid-2">
          {programs.map((p) => (
            <article className="card" key={p.slug} id={p.slug}>
              <span className="meta">{p.level} · {p.length}</span>
              <h3>{p.title}</h3>
              <p>{p.blurb}</p>
              <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <p style={{ margin: "16px 0 0" }}>
                <Link href={`/admissions?program=${p.slug}#enquire`}><strong>Enquire about this programme →</strong></Link>
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
