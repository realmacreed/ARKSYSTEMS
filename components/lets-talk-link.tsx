"use client";

import { goTo } from "@/lib/scroll";

export function LetsTalkLink() {
  return <a href="/contact" className="btn-primary" onClick={e => goTo(e, "contact")}>Let&apos;s Talk</a>;
}
