/** The ARK emblem: two legs of an A with a flat-topped keystone between them. Flat shapes, so it holds up at favicon size. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path className="mark-legs" d="M20.5 4h7L45 44H37L24 14.3 11 44H3z" />
      <path className="mark-key" d="M22.5 25.7h3l8 18.3h-19z" />
    </svg>
  );
}
