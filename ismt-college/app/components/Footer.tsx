import Link from "next/link";
import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">ISMT College</p>
          <p>{SITE.address}</p>
          <p>{SITE.email}</p>
          <p>{SITE.phone}</p>
        </div>
        <div>
          <p className="footer-h">Explore</p>
          <ul>
            <li><Link href="/programs">Programmes</Link></li>
            <li><Link href="/admissions">Admissions</Link></li>
            <li><Link href="/notices">Notices</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-h">Platform</p>
          <ul>
            <li><Link href="/cloud">Live cloud status</Link></li>
            <li><Link href="/api/health">Health endpoint</Link></li>
          </ul>
          <p className="muted">Hosted on Microsoft Azure behind Application Gateway with VM Scale Set autoscaling.</p>
        </div>
      </div>
      <div className="wrap footer-note">
        Academic demonstration for Unit 28: Cloud Computing (Cloud Pulse Pvt Ltd scenario). Sample content only; not the official college website.
      </div>
    </footer>
  );
}
