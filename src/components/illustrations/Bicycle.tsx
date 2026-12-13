
export interface BicycleProps {
  className?: string;
  animate?: boolean;
}

/**
 * Final scene: bride & groom riding a bicycle together.
 * Groom pedals in front, bride sits behind holding flowers, flowing saree & shawl.
 */
export default function Bicycle({ className = "", animate = false }: BicycleProps) {
  return (
    <svg
      className={`bicycle-illustration ${className} ${animate ? "animate-float-slow" : ""}`}
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bride and groom on bicycle"
      role="img"
    >
      <defs>
        <linearGradient id="bikeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5c151f" />
          <stop offset="100%" stopColor="#9b2c3c" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="150" cy="250" rx="90" ry="16" fill="#000" opacity="0.10" />

      {/* Bicycle frame */}
      <path d="M 110 140 L 150 140 L 190 150 L 160 180 L 120 180 Z" fill="none" stroke="#5c151f" strokeWidth="5" strokeLinejoin="round" />
      <path d="M 150 140 L 170 160" stroke="#5c151f" strokeWidth="5" strokeLinecap="round" />
      <path d="M 120 180 L 130 210" stroke="#5c151f" strokeWidth="5" strokeLinecap="round" /> {/* rear fork */}
      <path d="M 170 160 L 180 210" stroke="#5c151f" strokeWidth="5" strokeLinecap="round" /> {/* front fork */}

      {/* Wheels */}
      <circle cx="128" cy="200" r="28" fill="none" stroke="#3d1818" strokeWidth="6" />
      <circle cx="128" cy="200" r="22" fill="none" stroke="#8d5a2c" strokeWidth="2" opacity="0.5" />
      <circle cx="188" cy="188" r="26" fill="none" stroke="#3d1818" strokeWidth="6" />
      <circle cx="188" cy="188" r="20" fill="none" stroke="#8d5a2c" strokeWidth="2" opacity="0.5" />

      {/* Handlebars */}
      <path d="M 180 152 Q 180 140 192 140" stroke="#5c151f" strokeWidth="4" strokeLinecap="round" />
      <path d="M 188 140 L 190 132" stroke="#5c151f" strokeWidth="3" strokeLinecap="round" />

      {/* Seat */}
      <path d="M 142 136 Q 150 130 158 136" stroke="#5c151f" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Pedals / chain */}
      <circle cx="145" cy="162" r="8" fill="#8d5a2c" />
      <path d="M 137 162 Q 145 150 153 162" fill="none" stroke="#5c151f" strokeWidth="2" opacity="0.6" />

      {/* ---- Groom (front, pedaling) ---- */}
      <g transform="translate(132 118)">
        {/* body */}
        <path d="M -2 0 L 2 0 L 4 34 L -4 34 Z" fill="#fbf7ee" />
        <path d="M -2 22 L -2 34" stroke="#c9a227" strokeWidth="1.2" opacity="0.6" />
        {/* head */}
        <ellipse cx="0" cy="-12" rx="8" ry="9" fill="#f0d9c5" />
        <path d="M -8 -14 C -8 -10 0 -6 8 -10 C 8 -6 0 -2 -8 -14 Z" fill="#2d2420" opacity="0.75" />
        <circle cx="-2" cy="-14" r="1.4" fill="#2d2420" />
        <circle cx="2" cy="-14" r="1.4" fill="#2d2420" />
        <path d="M -2 -8 Q 0 -6 2 -8" stroke="#7a1f2b" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="-18" r="1.4" fill="#7a1f2b" />
        {/* arm holding handlebar */}
        <path d="M 4 6 Q 10 4 14 2" stroke="#f0d9c5" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* leg on pedal */}
        <path d="M 0 34 Q 6 44 0 52" stroke="#f0d9c5" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M 0 52 L -4 58" stroke="#d9a06b" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* ---- Bride (rear seat) ---- */}
      <g transform="translate(110 116)">
        {/* saree flowing behind */}
        <path d="M -10 6 Q -20 20 -16 56 Q -10 80 0 72 Q 10 56 4 16 Q 0 8 -10 6 Z" fill="#a61e2f" />
        <path d="M -8 10 Q -18 30 -12 52 Q -6 70 2 62 Q 8 48 2 18 Q 0 10 -8 10 Z" fill="#c9a227" opacity="0.5" />
        {/* body */}
        <path d="M -4 12 L 4 12 L 6 34 L -6 34 Z" fill="#fbf7ee" />
        {/* head */}
        <ellipse cx="0" cy="-4" rx="8" ry="9" fill="#f0d9c5" />
        <path d="M -8 -6 C -8 -2 0 2 8 -6 C 8 -2 0 6 -8 -6 Z" fill="#2d2420" />
        <circle cx="-2" cy="-6" r="1.4" fill="#2d2420" />
        <circle cx="2" cy="-6" r="1.4" fill="#2d2420" />
        <path d="M -2 -2 Q 0 0 2 -2" stroke="#7a1f2b" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="-10" r="1.5" fill="#7a1f2b" />
        {/* flowers in hair */}
        <circle cx="-3" cy="-9" r="2" fill="#fbe7e7" />
        <circle cx="3" cy="-9" r="2" fill="#fbe7e7" />
        {/* saree arm around groom */}
        <path d="M 6 16 Q 14 14 20 10" stroke="#f0d9c5" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* hand on groom shoulder */}
        <circle cx="20" cy="10" r="2.6" fill="#d9a06b" />
        {/* leg */}
        <path d="M -2 34 Q -4 44 -2 52" stroke="#f0d9c5" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M -2 52 L -6 58" stroke="#d9a06b" strokeWidth="2.5" strokeLinecap="round" />
        {/* bouquet on lap */}
        <circle cx="4" cy="40" r="5" fill="#f4d35e" opacity="0.95" />
        <circle cx="1" cy="38" r="3" fill="#ffffff" opacity="0.95" />
        <circle cx="7" cy="39" r="3" fill="#fbe7e7" opacity="0.9" />
      </g>

      {/* Motion lines behind bicycle */}
      <g stroke="#c9a227" strokeWidth="1.5" opacity="0.45">
        <path d="M 40 200 L 20 198" />
        <path d="M 50 220 L 26 218" />
        <path d="M 255 178 L 275 176" />
        <path d="M 265 198 L 285 196" />
      </g>
    </svg>
  );
}