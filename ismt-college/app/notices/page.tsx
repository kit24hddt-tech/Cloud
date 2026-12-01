import type { Metadata } from "next";
import { notices } from "@/lib/data";

export const metadata: Metadata = { title: "Notices" };

export default function Notices() {
  return (
    <>
      <section className="wrap page-head">
        <span className="eyebrow">Notices</span>
        <h1>College notices</h1>
        <p className="lead">Announcements for students, applicants and staff.</p>
      </section>
      <section className="section">
        <div className="wrap">
          <ul className="notice-list">
            {notices.map((n) => (
              <li key={n.title}>
                <time dateTime={n.date}>{new Date(n.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</time>
                <span className="tag">{n.tag}</span>
                <span>{n.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
