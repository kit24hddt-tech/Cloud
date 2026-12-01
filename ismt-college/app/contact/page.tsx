import type { Metadata } from "next";
import EnquiryForm from "../components/EnquiryForm";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <section className="wrap page-head">
        <span className="eyebrow">Contact</span>
        <h1>Get in touch</h1>
        <p className="lead">Questions about programmes, admissions or campus life? We reply within two working days.</p>
      </section>
      <section className="section">
        <div className="wrap grid grid-2" style={{ alignItems: "start" }}>
          <div className="card">
            <h3>Campus</h3>
            <p>{SITE.address}</p>
            <h3>Email</h3>
            <p>{SITE.email}</p>
            <h3>Phone</h3>
            <p>{SITE.phone}</p>
            <h3>Office hours</h3>
            <p style={{ marginBottom: 0 }}>Sunday to Friday, 9:00 – 17:00 (NPT)</p>
          </div>
          <div className="card">
            <h2>Send a message</h2>
            <EnquiryForm withProgram={false} />
          </div>
        </div>
      </section>
    </>
  );
}
