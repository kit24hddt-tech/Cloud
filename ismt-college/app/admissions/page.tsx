import type { Metadata } from "next";
import EnquiryForm from "../components/EnquiryForm";
import { steps } from "@/lib/data";

export const metadata: Metadata = { title: "Admissions" };

export default async function Admissions({ searchParams }: { searchParams: Promise<{ program?: string }> }) {
  const { program } = await searchParams;
  return (
    <>
      <section className="wrap page-head">
        <span className="eyebrow">Admissions</span>
        <h1>Apply to ISMT College</h1>
        <p className="lead">Applications for the January 2027 intake close on 15 December 2026.</p>
      </section>

      <section className="section">
        <div className="wrap grid grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2>How it works</h2>
            <ol style={{ paddingLeft: 20 }}>
              {steps.map((s) => (
                <li key={s.n} style={{ marginBottom: 14 }}>
                  <strong>{s.title}.</strong> {s.text}
                </li>
              ))}
            </ol>
          </div>
          <div id="enquire" className="card">
            <h2>Send an enquiry</h2>
            <EnquiryForm defaultProgram={program ?? ""} />
          </div>
        </div>
      </section>
    </>
  );
}
