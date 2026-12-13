
export interface EnvelopeProps {
  className?: string;
  animate?: boolean;
  open?: boolean;
}

/**
 * Illustrated opening wedding invitation / envelope-style card.
 * Cream envelope with red string, wax seal, floral corner ornaments,
 * and the bride & groom peeking from the top.
 */
export default function Envelope({
  className = "",
  animate = false,
  open = false,
}: EnvelopeProps) {
  return (
    <svg
      className={`envelope-illustration ${className} ${animate ? "animate-float" : ""} ${open ? "envelope-open" : ""}`}
      viewBox="0 0 260 420"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Wedding invitation envelope"
      role="img"
    >
      <defs>
        <linearGradient id="sealGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d32f2f" />
          <stop offset="100%" stopColor="#8e0000" />
        </linearGradient>
      </defs>

      {/* Envelope drop shadow */}
      <ellipse cx="130" cy="340" rx="95" ry="20" fill="#000" opacity="0.10" />

      {/* Envelope body */}
      <rect x="24" y="210" width="212" height="200" rx="22" fill="#fbf7ee" stroke="#efe5d2" strokeWidth="2" />
      <rect x="24" y="210" width="212" height="200" rx="22" fill="none" stroke="#c9a227" strokeWidth="1.2" opacity="0.4" />

      {/* Stitching border (dotted) */}
      <path
        d="M 28 214 H 232 M 28 394 H 232 M 28 214 V 394 M 232 214 V 394"
        stroke="#c9a227"
        strokeWidth="1.4"
        strokeDasharray="3,3"
        opacity="0.5"
      />

      {/* Red string across envelope */}
      <g stroke="#9b2c3c" strokeWidth="4" strokeLinecap="round">
        <path d="M 34 280 Q 130 292 226 280" />
        <path d="M 34 300 Q 130 312 226 300" />
      </g>

      {/* Wax seal center */}
      <circle cx="130" cy="290" r="20" fill="url(#sealGrad)" />
      <circle cx="130" cy="290" r="14" fill="#d32f2f" />
      <circle cx="130" cy="290" r="8" fill="#c9a227" />
      <path d="M 124 290 Q 130 284 136 290 Q 130 296 124 290" fill="none" stroke="#8e0000" strokeWidth="1" opacity="0.7" />
      <path d="M 130 290 L 130 274 L 136 282" fill="none" stroke="#8e0000" strokeWidth="1" opacity="0.6" />

      {/* Floral corner ornaments */}
      <g fill="#c9a227" opacity="0.7">
        {/* top-left corner */}
        <path d="M 44 230 Q 40 226 44 222 Q 48 226 44 230 Z" />
        <circle cx="44" cy="226" r="2" fill="#c9a227" />
        {/* top-right corner */}
        <path d="M 216 230 Q 220 226 216 222 Q 212 226 216 230 Z" />
        <circle cx="216" cy="226" r="2" fill="#c9a227" />
        {/* bottom-left corner */}
        <path d="M 44 378 Q 40 382 44 386 Q 48 382 44 378 Z" />
        <circle cx="44" cy="382" r="2" fill="#c9a227" />
        {/* bottom-right corner */}
        <path d="M 216 378 Q 220 382 216 386 Q 212 382 216 378 Z" />
        <circle cx="216" cy="382" r="2" fill="#c9a227" />
      </g>

      {/* Bride & groom peeking from top (only when closed / open state) */}
      <g
        transform={`translate(0 ${open ? 30 : 0})`}
        opacity={open ? 0 : 1}
        className="peeking-couple"
      >
        {/* Groom (left) */}
        <ellipse cx="90" cy="160" rx="16" ry="18" fill="#f0d9c5" />
        <path d="M 78 146 C 78 140 90 136 102 142 C 114 148 116 160 106 172 C 98 182 88 176 78 146 Z" fill="#2d2420" opacity="0.8" />
        <circle cx="84" cy="156" r="1.8" fill="#2d2420" />
        <circle cx="96" cy="156" r="1.8" fill="#2d2420" />
        <path d="M 86 164 Q 90 168 94 164" stroke="#7a1f2b" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="90" cy="150" r="2" fill="#7a1f2b" />
        <path d="M 82 176 Q 90 176 98 176" stroke="#f0d9c5" strokeWidth="5" strokeLinecap="round" />
        <path d="M 74 178 Q 90 190 106 178" stroke="#f0d9c5" strokeWidth="5" strokeLinecap="round" />

        {/* Bride (right) */}
        <ellipse cx="170" cy="156" rx="16" ry="18" fill="#f0d9c5" />
        <path d="M 158 144 C 158 140 170 136 182 142 C 194 148 196 160 186 172 C 178 182 168 176 158 144 Z" fill="#2d2420" opacity="0.75" />
        <circle cx="164" cy="152" r="1.8" fill="#2d2420" />
        <circle cx="176" cy="152" r="1.8" fill="#2d2420" />
        <path d="M 166 160 Q 170 164 174 160" stroke="#7a1f2b" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="170" cy="146" r="2" fill="#7a1f2b" />
        <circle cx="164" cy="148" r="2" fill="#fbe7e7" />
        <circle cx="176" cy="148" r="2" fill="#fbe7e7" />
        <path d="M 162 172 Q 170 172 178 172" stroke="#f0d9c5" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Small decorative hearts floating around envelope */}
      <g fill="#b71c1c" opacity="0.5">
        <path d="M 56 242 Q 52 240 52 238 Q 52 236 56 236 Q 60 236 60 238 Q 60 240 56 242 Z" />
        <path d="M 204 352 Q 200 350 200 348 Q 200 346 204 346 Q 208 346 208 348 Q 208 350 204 352 Z" />
        <path d="M 78 368 Q 74 366 74 364 Q 74 362 78 362 Q 82 362 82 364 Q 82 366 78 368 Z" />
      </g>
    </svg>
  );
}