/** The ARK emblem: two legs of an A with the keystone between them. Flat shapes, so it holds up at favicon size. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path className="mark-legs" d="M19 4h10l17 40H35L24 18 13 44H2z" />
      <path className="mark-key" d="M24 29l6.5 15h-13z" />
    </svg>
  );
}
