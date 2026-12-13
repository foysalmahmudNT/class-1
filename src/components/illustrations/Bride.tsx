
export interface BrideProps {
  className?: string;
  animate?: boolean;
}

/**
 * Bride illustration — traditional Bengali wedding attire.
 * Red saree with gold/white border, gold jewellery, flowers in hair, holding a bouquet.
 * Drawn as inline SVG so it can be animated with GSAP / CSS.
 */
export default function Bride({ className = "", animate = false }: BrideProps) {
  return (
    <svg
      className={`bride-illustration ${className} ${animate ? "animate-float-slow" : ""}`}
      viewBox="0 0 220 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bride"
      role="img"
    >
      <defs>
        <linearGradient id="brideSaree" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a61e2f" />
          <stop offset="60%" stopColor="#7a1f2b" />
          <stop offset="100%" stopColor="#5c151f" />
        </linearGradient>
        <linearGradient id="sareeBorder" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c9a227" />
          <stop offset="100%" stopColor="#e8d6a5" />
        </linearGradient>
      </defs>

      {/* Saree pallu flowing behind */}
      <path
        d="M 60 40 C 20 50 15 140 30 220 C 45 300 70 270 90 210 C 75 150 80 90 60 40 Z"
        fill="url(#brideSaree)"
        className="transition-transform duration-700"
      />
      <path
        d="M 50 55 C 25 65 20 130 35 190 C 50 250 75 230 90 180 C 80 130 85 80 50 55 Z"
        fill="url(#sareeBorder)"
        opacity="0.55"
      />

      {/* Body / saree pleats */}
      <path
        d="M 78 95 L 88 250 L 112 250 L 102 95 Z"
        fill="url(#brideSaree)"
      />
      <path d="M 78 95 L 88 250" stroke="#c9a227" strokeWidth="1" opacity="0.35" />
      <path d="M 88 95 L 98 250" stroke="#c9a227" strokeWidth="1" opacity="0.3" />
      <path d="M 98 95 L 108 250" stroke="#c9a227" strokeWidth="1" opacity="0.25" />

      {/* Blouse */}
      <path d="M 82 110 L 108 110 L 106 145 L 84 145 Z" fill="#7a1f2b" />

      {/* Neck */}
      <path d="M 88 145 L 102 145 L 100 152 L 90 152 Z" fill="#f0d9c5" />

      {/* Face */}
      <ellipse cx="94" cy="108" rx="12" ry="14" fill="#f0d9c5" />
      {/* Hair (dark, with flowers)} */}
      <path
        d="M 82 94 C 82 84 94 78 106 84 C 118 90 122 102 114 116 C 106 128 94 126 82 94 Z"
        fill="#2d2420"
      />
      <path d="M 106 84 C 118 90 126 106 120 126 C 114 138 102 136 94 122" fill="#2d2420" opacity="0.7" />

      {/* Flowers in hair */}
      <circle cx="90" cy="92" r="3" fill="#fbe7e7" />
      <circle cx="98" cy="94" r="3" fill="#fbe7e7" />
      <circle cx="104" cy="100" r="2.5" fill="#fbe7e7" />
      <circle cx="94" cy="104" r="2.5" fill="#fbe7e7" />

      {/* Jewellery: earrings */}
      <circle cx="83" cy="114" r="1.6" fill="#c9a227" />
      <circle cx="105" cy="114" r="1.6" fill="#c9a227" />
      <path d="M 83 116 L 80 122" stroke="#c9a227" strokeWidth="1.2" fill="none" />
      <path d="M 105 116 L 108 122" stroke="#c9a227" strokeWidth="1.2" fill="none" />

      {/* Nose ring */}
      <circle cx="93" cy="116" r="1.2" fill="#c9a227" />

      {/* Eyes & smile */}
      <path d="M 88 105 Q 90 107 92 105" stroke="#2d2420" strokeWidth="1.4" fill="none" />
      <path d="M 96 105 Q 94 107 92 105" stroke="#2d2420" strokeWidth="1.4" fill="none" />
      <path d="M 90 116 Q 94 120 98 116" stroke="#7a1f2b" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* Bindi */}
      <circle cx="94" cy="100" r="1.8" fill="#7a1f2b" />

      {/* Arms: one holding bouquet, one extended */}
      <path
        d="M 84 130 Q 76 135 70 150 Q 66 160 72 168"
        fill="none"
        stroke="#f0d9c5"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M 72 168 L 76 178" stroke="#d9a06b" strokeWidth="3" strokeLinecap="round" />

      <path
        d="M 106 130 Q 114 135 120 150 Q 124 160 130 170"
        fill="none"
        stroke="#f0d9c5"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M 130 170 L 136 180" stroke="#d9a06b" strokeWidth="3" strokeLinecap="round" />

      {/* Bouquet */}
      <g transform="translate(130 168)">
        <circle cx="0" cy="-6" r="7" fill="#f4d35e" opacity="0.9" />
        <circle cx="-4" cy="-4" r="4.5" fill="#ffffff" opacity="0.95" />
        <circle cx="4" cy="-3" r="4" fill="#fbe7e7" opacity="0.9" />
        <circle cx="0" cy="0" r="3" fill="#c9a227" opacity="0.95" />
        <path d="M -2 -4 Q 0 -2 2 -4" stroke="#7a1f2b" strokeWidth="1.2" fill="none" />
        <path d="M 0 -10 L 0 -14" stroke="#5c151f" strokeWidth="2" />
        <path d="M -2 -14 L 2 -14" stroke="#5c151f" strokeWidth="1" opacity="0.6" />
      </g>

      {/* Saree bottom border detail */}
      <path
        d="M 78 248 Q 95 252 112 248"
        fill="none"
        stroke="#c9a227"
        strokeWidth="2.5"
        opacity="0.8"
      />

      {/* Feet */}
      <ellipse cx="86" cy="258" rx="7" ry="3.5" fill="#d9a06b" />
      <ellipse cx="104" cy="258" rx="7" ry="3.5" fill="#d9a06b" />
    </svg>
  );
}