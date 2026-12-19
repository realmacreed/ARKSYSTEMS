/** The ARK emblem: two legs of an A with a flat-topped keystone between them. Flat shapes, so it holds up at favicon size. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path className="mark-legs" d="M19.5 4h9L46 44H36L24 16.6 12 44H2z" />
      <path className="mark-key" d="M22.5 28h3l7 16h-17z" />
    </svg>
  );
}
