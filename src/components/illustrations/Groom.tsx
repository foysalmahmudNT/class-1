
export interface GroomProps {
  className?: string;
  animate?: boolean;
}

/**
 * Groom illustration — traditional Bengali wedding attire.
 * Cream/ivory panjabi with red shawl (shawl draped), mojari shoes, happy expression.
 */
export default function Groom({ className = "", animate = false }: GroomProps) {
  return (
    <svg
      className={`groom-illustration ${className} ${animate ? "animate-float" : ""}`}
      viewBox="0 0 220 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Groom"
      role="img"
    >
      <defs>
        <linearGradient id="groomShawl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9b2c3c" />
          <stop offset="100%" stopColor="#5c151f" />
        </linearGradient>
      </defs>

      {/* Shawl draped over shoulder & arm */}
      <path
        d="M 50 95 Q 30 110 35 160 Q 40 210 70 200 Q 90 190 100 140 Q 105 110 90 95 Q 70 90 50 95 Z"
        fill="url(#groomShawl)"
        opacity="0.92"
      />
      <path d="M 45 105 Q 35 125 40 170 Q 45 200 70 195 Q 85 190 95 150 Q 100 125 88 105" fill="none" stroke="#c9a227" strokeWidth="1.5" opacity="0.5" />

      {/* Panjabi (cream tunic) */}
      <path d="M 78 118 L 132 118 L 134 220 L 106 250 L 76 250 L 76 220 Z" fill="#fbf7ee" />
      <path d="M 78 118 L 106 150 L 106 220 L 78 220 Z" fill="#f3ebe2" opacity="0.6" />

      {/* Front panel / button placket */}
      <path d="M 96 118 L 104 118 L 104 220 L 96 220 Z" fill="#efe5d2" />
      <circle cx="100" cy="134" r="1.4" fill="#c9a227" />
      <circle cx="100" cy="152" r="1.4" fill="#c9a227" />
      <circle cx="100" cy="170" r="1.4" fill="#c9a227" />
      <circle cx="100" cy="188" r="1.4" fill="#c9a227" />

      {/* Red shawl end hanging front */}
      <path d="M 92 120 Q 100 135 98 170 Q 96 200 102 220" fill="none" stroke="#7a1f2b" strokeWidth="5" strokeLinecap="round" opacity="0.85" />

      {/* Neck */}
      <path d="M 94 118 L 106 118 L 104 126 L 96 126 Z" fill="#f0d9c5" />

      {/* Face */}
      <ellipse cx="100" cy="92" rx="13" ry="15" fill="#f0d9c5" />
      {/* Hair (dark, neatly combed) */}
      <path
        d="M 88 78 C 88 70 100 66 112 72 C 124 78 126 92 114 102 C 106 110 94 108 88 78 Z"
        fill="#2d2420"
      />
      <path d="M 112 72 C 124 78 128 94 116 106 C 104 114 94 110 88 80" fill="#2d2420" opacity="0.5" />

      {/* Earrings */}
      <circle cx="87" cy="98" r="1.4" fill="#c9a227" />
      <circle cx="113" cy="98" r="1.4" fill="#c9a227" />

      {/* Eyes & smile */}
      <path d="M 94 88 Q 96 90 98 88" stroke="#2d2420" strokeWidth="1.4" fill="none" />
      <path d="M 102 88 Q 100 90 98 88" stroke="#2d2420" strokeWidth="1.4" fill="none" />
      <path d="M 96 100 Q 100 104 104 100" stroke="#7a1f2b" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* Bindi / tilak */}
      <circle cx="100" cy="84" r="2" fill="#7a1f2b" />

      {/* Mustache */}
      <path d="M 95 96 Q 100 98 105 96" stroke="#2d2420" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M 97 97 L 93 100" stroke="#2d2420" strokeWidth="1" fill="none" />
      <path d="M 103 97 L 107 100" stroke="#2d2420" strokeWidth="1" fill="none" />

      {/* Arms */}
      <path
        d="M 80 140 Q 70 150 62 170 Q 58 190 66 205"
        fill="none"
        stroke="#f0d9c5"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M 66 205 L 70 218" stroke="#d9a06b" strokeWidth="3" strokeLinecap="round" />

      <path
        d="M 118 140 Q 128 150 136 170 Q 140 190 132 205"
        fill="none"
        stroke="#f0d9c5"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M 132 205 L 128 218" stroke="#d9a06b" strokeWidth="3" strokeLinecap="round" />

      {/* Panjabi bottom border */}
      <path d="M 76 248 Q 106 254 134 248" fill="none" stroke="#c9a227" strokeWidth="2.5" opacity="0.8" />

      {/* Pyjama (cream pants) */}
      <path d="M 86 250 L 84 280 L 94 292 L 100 288 L 102 250 Z" fill="#fbf7ee" />
      <path d="M 114 250 L 116 280 L 126 292 L 120 288 L 118 250 Z" fill="#fbf7ee" />

      {/* Mojari shoes */}
      <path d="M 88 288 Q 86 296 94 298 Q 100 296 98 288 Z" fill="#8d5a2c" />
      <path d="M 118 288 Q 116 296 124 298 Q 130 296 128 288 Z" fill="#8d5a2c" />
      <path d="M 92 294 Q 94 298 96 294" stroke="#c9a227" strokeWidth="1" fill="none" />
      <path d="M 122 294 Q 124 298 126 294" stroke="#c9a227" strokeWidth="1" fill="none" />
    </svg>
  );
}