
export interface PostboxProps {
  className?: string;
  animate?: boolean;
}

/**
 * Red postal / postbox illustration — traditional British-style pillar box.
 * Cream background letter card leaning beside it with a wax seal.
 */
export default function Postbox({ className = "", animate = false }: PostboxProps) {
  return (
    <svg
      className={`postbox-illustration ${className} ${animate ? "animate-float-slow" : ""}`}
      viewBox="0 0 240 360"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Red postbox"
      role="img"
    >
      <defs>
        <linearGradient id="postboxGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d32f2f" />
          <stop offset="55%" stopColor="#b71c1c" />
          <stop offset="100%" stopColor="#8e0000" />
        </linearGradient>
        <linearGradient id="postboxTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b71c1c" />
          <stop offset="100%" stopColor="#d32f2f" />
        </linearGradient>
      </defs>

      {/* Postbox shadow */}
      <ellipse cx="140" cy="282" rx="52" ry="14" fill="#000" opacity="0.12" />

      {/* Main postbox body */}
      <rect x="96" y="96" width="88" height="170" rx="8" fill="url(#postboxGrad)" />
      <rect x="96" y="96" width="88" height="24" rx="8" fill="url(#postboxTop)" />
      {/* Top rim */}
      <path d="M 96 96 L 184 96 L 184 108 Q 184 116 140 122 Q 96 116 96 108 Z" fill="#c62828" />
      {/* Arch top curve detail */}
      <path d="M 96 108 Q 140 116 184 108" fill="none" stroke="#c62828" strokeWidth="2" opacity="0.6" />

      {/* Letter slot */}
      <path d="M 112 136 L 168 136 L 168 146 L 112 146 Z" fill="#2d2420" />
      <path d="M 112 146 L 112 152 L 168 152 L 168 146 Z" fill="#1a1a1a" />

      {/* Crown royal insignia (simplified) */}
      <g transform="translate(140 112)">
        <path d="M 0 -6 L 6 -2 L 4 2 L 6 6 L 0 4 L -6 6 L -4 2 L -6 -2 Z" fill="#c9a227" />
        <circle cx="0" cy="-2" r="1.6" fill="#7a1f2b" />
      </g>

      {/* Collection time plate */}
      <rect x="114" y="168" width="52" height="10" rx="2" fill="#c9a227" opacity="0.9" />
      <rect x="114" y="168" width="52" height="2" fill="#b71c1c" />

      {/* Door seam line */}
      <path d="M 140 130 L 140 262" stroke="#c62828" strokeWidth="1.2" opacity="0.5" />

      {/* Bottom base */}
      <rect x="100" y="266" width="80" height="14" rx="3" fill="#8e0000" />

      {/* Number plaque */}
      <rect x="122" y="242" width="36" height="10" rx="2" fill="#c9a227" opacity="0.9" />

      {/* ---- Leaning letter card next to postbox ---- */}
      <g transform="translate(10 60) rotate(-8)">
        <rect x="0" y="0" width="78" height="200" rx="6" fill="#fbf7ee" stroke="#efe5d2" strokeWidth="2" />
        <rect x="0" y="0" width="78" height="200" rx="6" fill="none" stroke="#c9a227" strokeWidth="1" opacity="0.35" />
        {/* Stitch border */}
        <path d="M 6 6 H 72 M 6 194 H 72 M 6 6 V 194 M 72 6 V 194" stroke="#c9a227" strokeWidth="1" strokeDasharray="2,2" opacity="0.5" />

        {/* Letter content */}
        <text x="40" y="60" textAnchor="middle" fill="#5c151f" fontFamily="serif" fontSize="13" fontWeight="600" letterSpacing="0.6">
          শুভেচ্ছা
        </text>
        <text x="40" y="82" textAnchor="middle" fill="#7a1f2b" fontFamily="serif" fontSize="10.5" opacity="0.85">
          রহিম ও রহিমার
        </text>
        <text x="40" y="96" textAnchor="middle" fill="#7a1f2b" fontFamily="serif" fontSize="10.5" opacity="0.85">
          বিবাহ আমন্ত্রণ
        </text>

        {/* Wax seal on letter */}
        <circle cx="40" cy="130" r="14" fill="#b71c1c" />
        <circle cx="40" cy="130" r="10" fill="#d32f2f" />
        <circle cx="40" cy="130" r="6" fill="#c9a227" />
        <path d="M 34 130 Q 40 124 46 130 Q 40 136 34 130" fill="none" stroke="#8e0000" strokeWidth="1" opacity="0.7" />

        {/* Address lines */}
        <text x="40" y="170" textAnchor="middle" fill="#5c151f" fontFamily="serif" fontSize="9.5" opacity="0.7">
          বর ও কনের নিমন্ত্রণ
        </text>
        <text x="40" y="184" textAnchor="middle" fill="#5c151f" fontFamily="serif" fontSize="9.5" opacity="0.6">
          ঢাকা, বাংলাদেশ
        </text>
      </g>
    </svg>
  );
}