"use client";

import Link from "next/link";
import { goTo } from "@/lib/scroll";

export function LetsTalkLink() {
  return <Link href="/contact" prefetch={false} className="btn-primary" onClick={e => goTo(e, "contact")}>Let&apos;s Talk</Link>;
}
