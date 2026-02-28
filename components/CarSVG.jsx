export default function CarSVG() {
  return (
    <svg
      viewBox="0 0 500 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[620px] drop-shadow-[0_20px_60px_rgba(200,240,60,0.18)]"
      aria-label="McLaren 720S top view"
    >
      <defs>
        <linearGradient id="bodyGrad" x1="250" y1="0" x2="250" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2a2a2e" />
          <stop offset="100%" stopColor="#111113" />
        </linearGradient>

        <linearGradient id="accentGrad" x1="0" y1="0" x2="500" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="transparent" />
          <stop offset="40%"  stopColor="#c8f03c" stopOpacity="0.7" />
          <stop offset="60%"  stopColor="#c8f03c" stopOpacity="0.7" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>

        <filter id="carShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="16" floodColor="#000" floodOpacity="0.8" />
        </filter>

        <radialGradient id="glassGrad" cx="50%" cy="40%" r="50%">
          <stop offset="0%"   stopColor="#c8f03c" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#c8f03c" stopOpacity="0.03" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="250" cy="260" rx="180" ry="18" fill="#000" opacity="0.6" filter="url(#carShadow)" />

      {/* Main body */}
      <path
        d="M 90 155 C 70 155 50 148 42 138 C 30 122 28 105 35 88
           C 44 66 72 52 100 46 C 130 40 180 38 250 38
           C 320 38 370 40 400 46 C 428 52 456 66 465 88
           C 472 105 470 122 458 138 C 450 148 430 155 410 155 Z"
        fill="url(#bodyGrad)" stroke="#2e2e36" strokeWidth="1"
      />

      {/* Lower skirt */}
      <path
        d="M 88 155 C 68 155 48 150 38 142 L 32 160 C 38 172 62 182 90 184
           L 410 184 C 438 182 462 172 468 160 L 462 142 C 452 150 432 155 412 155 Z"
        fill="#18181c" stroke="#2a2a30" strokeWidth="0.8"
      />

      {/* Cockpit / windshield */}
      <path
        d="M 170 90 C 185 60 220 52 250 52 C 280 52 315 60 330 90
           C 340 108 338 128 330 140 L 170 140 C 162 128 160 108 170 90 Z"
        fill="url(#glassGrad)" stroke="rgba(200,240,60,0.3)" strokeWidth="1"
      />

      {/* Cockpit inner arc */}
      <path d="M 192 98 C 205 72 230 64 250 64 C 270 64 295 72 308 98"
        stroke="rgba(200,240,60,0.15)" strokeWidth="1" fill="none" />

      {/* Accent stripe */}
      <path d="M 88 148 L 412 148" stroke="url(#accentGrad)" strokeWidth="2" />

      {/* Front splitter */}
      <path d="M 150 42 C 200 36 220 34 250 34 C 280 34 300 36 350 42"
        stroke="rgba(200,240,60,0.4)" strokeWidth="1.5" fill="none" />

      {/* Rear diffuser vents */}
      <path
        d="M 170 182 L 170 192 M 205 184 L 205 194 M 240 185 L 240 195
           M 260 185 L 260 195 M 295 184 L 295 194 M 330 182 L 330 192"
        stroke="rgba(200,240,60,0.2)" strokeWidth="1" fill="none"
      />

      {/* Left wheel */}
      <ellipse cx="108" cy="118" rx="52" ry="50" fill="#0d0d10" stroke="#222228" strokeWidth="2" />
      <ellipse cx="108" cy="118" rx="38" ry="36" fill="#111115" stroke="#2a2a32" strokeWidth="1" />
      <ellipse cx="108" cy="118" rx="22" ry="21" fill="#1a1a1f" stroke="rgba(200,240,60,0.25)" strokeWidth="1" />
      <line x1="108" y1="97"  x2="108" y2="139" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <line x1="87"  y1="118" x2="129" y2="118" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <line x1="93"  y1="103" x2="123" y2="133" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <line x1="123" y1="103" x2="93"  y2="133" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <ellipse cx="108" cy="118" rx="7" ry="7" fill="#c8f03c" opacity="0.6" />

      {/* Right wheel */}
      <ellipse cx="392" cy="118" rx="52" ry="50" fill="#0d0d10" stroke="#222228" strokeWidth="2" />
      <ellipse cx="392" cy="118" rx="38" ry="36" fill="#111115" stroke="#2a2a32" strokeWidth="1" />
      <ellipse cx="392" cy="118" rx="22" ry="21" fill="#1a1a1f" stroke="rgba(200,240,60,0.25)" strokeWidth="1" />
      <line x1="392" y1="97"  x2="392" y2="139" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <line x1="371" y1="118" x2="413" y2="118" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <line x1="377" y1="103" x2="407" y2="133" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <line x1="407" y1="103" x2="377" y2="133" stroke="rgba(200,240,60,0.3)" strokeWidth="1.2" />
      <ellipse cx="392" cy="118" rx="7" ry="7" fill="#c8f03c" opacity="0.6" />

      {/* Headlights */}
      <path d="M 42 92 C 52 82 70 76 85 78 L 88 90 C 72 89 56 95 48 103 Z"
        fill="rgba(200,240,60,0.6)" />
      <path d="M 458 92 C 448 82 430 76 415 78 L 412 90 C 428 89 444 95 452 103 Z"
        fill="rgba(200,240,60,0.6)" />

      {/* Hood vents */}
      <path
        d="M 220 68 L 220 88 M 235 65 L 235 88 M 250 64 L 250 88 M 265 65 L 265 88 M 280 68 L 280 88"
        stroke="rgba(200,240,60,0.12)" strokeWidth="1" fill="none"
      />

      {/* Top highlight */}
      <path d="M 130 60 C 175 50 200 47 250 47 C 300 47 325 50 370 60"
        stroke="rgba(255,255,255,0.06)" strokeWidth="2" fill="none" />
    </svg>
  );
}
