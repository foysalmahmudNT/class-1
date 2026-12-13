
export interface FloralOrnamentProps {
  className?: string;
  side?: "tl" | "tr" | "bl" | "br";
  color?: string;
}

/**
 * Delicate floral corner ornament used on the invitation card & envelope.
 */
export default function FloralOrnament({
  className = "",
  side = "tl",
  color = "#c9a227",
}: FloralOrnamentProps) {
  // Each corner is a small set of floral flourishes.
  // The transform positions & mirrors the same motif per corner.
  const transforms: Record<string, string> = {
    tl: "translate(0,0) scale(1)",
    tr: "translate(30,0) scale(-1,1)",
    bl: "translate(0,30) scale(1,-1)",
    br: "translate(30,30) scale(-1,-1)",
  };

  return (
    <svg
      className={`floral-ornament ${className} floral-${side}`}
      viewBox="0 0 30 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform={transforms[side]} fill={color} opacity="0.75">
        <path d="M 2 6 Q 0 4 0 2 Q 2 0 4 0 Q 6 0 8 2 Q 10 4 10 6 L 10 8 Q 8 10 6 10 Q 4 10 2 8 Q 0 6 0 4 Q 0 2 2 0 Q 4 0 6 2 Q 8 4 10 6 Q 10 8 8 10 Q 6 10 4 8 Q 2 6 2 6 Z" />
        <path d="M 14 22 Q 12 20 12 18 Q 12 16 14 16 Q 16 16 16 18 Q 16 20 14 22 L 14 24 Q 12 26 10 26 Q 8 26 6 24 Q 4 22 4 20 Q 4 18 6 16 Q 8 14 10 16 Q 10 18 12 20 Q 12 22 14 22 Z" />
        <circle cx="2" cy="6" r="1.4" fill="#c9a227" opacity="0.9" />
        <circle cx="10" cy="6" r="1.4" fill="#c9a227" opacity="0.9" />
        <circle cx="4" cy="10" r="1.2" fill="#c9a227" opacity="0.9" />
        <circle cx="26" cy="24" r="1.4" fill="#c9a227" opacity="0.9" />
        <circle cx="18" cy="24" r="1.4" fill="#c9a227" opacity="0.9" />
        <circle cx="22" cy="20" r="1.2" fill="#c9a227" opacity="0.9" />
      </g>
    </svg>
  );
}