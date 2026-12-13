import { useEffect, useRef } from "react";

export interface HeartProps {
  className?: string;
  color?: string;
  drawOnMount?: boolean;
}

/**
 * Romantic heart illustration with SVG stroke-dasharray draw animation.
 * When drawOnMount is true, the heart outline animates as if being drawn.
 */
export default function Heart({
  className = "",
  color = "#9b2c3c",
  drawOnMount = false,
}: HeartProps) {
  const heartRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!drawOnMount || !pathRef.current || !heartRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();
    path.style.transition = "none";
    path.style.strokeDasharray = `${length} ${length}`;
    path.style.strokeDashoffset = `${length}`;

    // Force reflow
    path.getBoundingClientRect();

    path.style.transition = "stroke-dashoffset 2.2s cubic-bezier(0.4, 0, 0.2, 1)";
    path.style.strokeDashoffset = "0";

    // Subtle pulse after drawing
    const svg = heartRef.current;
    svg.classList.add("animate-pulse-slow");
  }, [drawOnMount, color]);

  const heartPath =
    "M 60 2 C 30 2 10 22 10 52 C 10 72 28 90 48 110 C 58 120 72 118 80 110 C 88 118 102 120 112 110 C 132 90 150 72 150 52 C 150 22 130 2 100 2 C 90 2 80 4 70 8 C 65 6 62 4 60 2 Z";

  return (
    <svg
      ref={heartRef}
      className={`heart-illustration ${className}`}
      viewBox="0 0 160 160"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Heart"
      role="img"
    >
      <defs>
        <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9a227" />
          <stop offset="50%" stopColor={color} />
          <stop offset="100%" stopColor="#5c151f" />
        </linearGradient>
      </defs>

      {/* Faint background heart (glow) */}
      <path
        d={heartPath}
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity="0.25"
        className="animate-float-slow"
      />

      {/* Main animated heart outline */}
      <path
        ref={pathRef}
        d={heartPath}
        fill="none"
        stroke="url(#heartGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fillOpacity={drawOnMount ? 0.12 : 0}
        className="transition-all duration-1000"
      />

      {/* Inner shine */}
      <path
        d="M 78 46 C 86 54 84 66 78 74 C 72 66 70 54 78 46 Z"
        fill="#ffffff"
        opacity={drawOnMount ? 0.6 : 0}
        className="transition-opacity duration-1000"
      />
    </svg>
  );
}