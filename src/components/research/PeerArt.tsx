/** Two devices whose ranges overlap: nothing sits between them. Framed like the other drawings. */
export default function PeerArt() {
  return (
    <svg viewBox="45 -16.875 310 193.75" fill="none" strokeWidth="1" role="img" aria-label="Two devices within direct reach of each other"
      className="block h-auto w-full" stroke="var(--color-outline)">
      {[34, 56, 78].map((r, i) => (
        <g key={r} strokeOpacity={0.6 - i * 0.17}>
          <circle cx="140" cy="80" r={r} stroke="var(--color-tertiary)" />
          <circle cx="260" cy="80" r={r} stroke="var(--color-secondary)" />
        </g>
      ))}
      <g stroke="var(--color-on-surface)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M124 68h32v22h-32z M118 96h44" />
        <path d="M250 62h20a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3h-20a3 3 0 0 1-3-3V65a3 3 0 0 1 3-3z M257 92h6" />
      </g>
    </svg>
  );
}
