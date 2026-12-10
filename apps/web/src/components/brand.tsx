type LogoMarkProps = {
  size?: number;
  className?: string;
};

/**
 * Shipping Labs mark — a tilted orbital system (two orbit rings, a central
 * core, and a cyan satellite node). Reads as "systems / labs / in motion"
 * and ties directly into the homepage hero's orbital visual, so the brand
 * stays coherent from the header down to the hero. Scales cleanly to 24px.
 */
export function LogoMark({ size = 46, className }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="rotate(-24 24 24)">
        {/* outer orbit — thicker, crisp */}
        <ellipse cx="24" cy="24" rx="18" ry="9" stroke="currentColor" strokeWidth="2.4" />
        {/* inner orbit — thinner, lighter for depth */}
        <ellipse cx="24" cy="24" rx="9.5" ry="4.6" stroke="currentColor" strokeWidth="1.3" opacity="0.55" />
      </g>
      {/* core */}
      <circle cx="24" cy="24" r="3.6" fill="currentColor" />
      {/* satellite node */}
      <circle cx="37" cy="13.5" r="3.5" fill="var(--cyan)" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return <span className="brand"><LogoMark size={46} />{!compact && <span>Shipping Labs</span>}</span>;
}
