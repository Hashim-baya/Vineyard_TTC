/** Two heavy closing quotation marks (block + tail), as on the reference quote designs. Decorative. */
export function QuoteMarks({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 110" aria-hidden="true" focusable="false">
      <path d="M0 0h48v62L20 110H0l14-48H0z" />
      <path d="M68 0h48v62l-28 48H68l14-48H68z" />
    </svg>
  );
}
