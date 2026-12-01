import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ISMT College | Kathmandu", template: "%s | ISMT College" },
  description:
    "ISMT College demo website: programmes, admissions and notices, hosted on Microsoft Azure for the Unit 28 Cloud Computing assignment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
