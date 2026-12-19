"use client";

import Link from "next/link";
import { goTo, startProject } from "@/lib/scroll";

type Props = Omit<React.ComponentProps<"a">, "href" | "onClick"> & {
  /** Section id, or "" for the top of the page. */
  to: string;
  /** Also fill the contact form's "What do you need?" field with this. */
  subject?: string;
  onNavigate?: () => void;
};

/** Link to a section of the page. It scrolls there without a page load and keeps the address in step.
 *  With JavaScript off it is an ordinary link to that section's own page. */
export function SectionLink({ to, subject, onNavigate, ...rest }: Props) {
  return (
    <Link
      href={"/" + to}
      prefetch={false}
      onClick={e => {
        if (subject) startProject(e, subject); else goTo(e, to);
        onNavigate?.();
      }}
      {...rest}
    />
  );
}
