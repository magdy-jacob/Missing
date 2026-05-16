export function CopticCrossWatermark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"
      className={className} aria-hidden="true">
      {/* Vertical bar */}
      <rect x="43" y="10" width="14" height="80" rx="2" fill="currentColor" />
      {/* Horizontal bar */}
      <rect x="10" y="38" width="80" height="14" rx="2" fill="currentColor" />
      {/* Top terminal */}
      <circle cx="50" cy="10" r="5" fill="currentColor" />
      <circle cx="50" cy="90" r="5" fill="currentColor" />
      <circle cx="10" cy="45" r="5" fill="currentColor" />
      <circle cx="90" cy="45" r="5" fill="currentColor" />
      {/* Center diamond */}
      <rect x="44" y="39" width="12" height="12" rx="2" transform="rotate(45 50 45)" fill="currentColor" />
    </svg>
  );
}
