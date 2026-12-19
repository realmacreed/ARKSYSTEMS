import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | ARK Systems" };

export default function NotFound() {
  return (
    <main className="notfound">
      <span className="section-num">{"//"} <span className="seq-num">404</span> / Not Found</span>
      <h1 className="section-title">Nothing Here.</h1>
      <p className="section-sub">That address doesn&apos;t lead anywhere on this site.</p>
      <div className="notfound-links">
        <Link href="/" className="btn-primary">Back to Home</Link>
        <Link href="/contact" prefetch={false} className="starter-alt">Or get in touch <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  );
}
