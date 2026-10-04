import React from "react";

const AuthBackground = () => {
  return (
    <div className="auth-bg" aria-hidden="true">
      {/* Soft atmospheric ambient radial lighting */}
      <div className="auth-ambient-glow auth-ambient-glow-top" />
      <div className="auth-ambient-glow auth-ambient-glow-right" />
      <div className="auth-ambient-glow auth-ambient-glow-bottom" />
      <div className="auth-ambient-glow auth-ambient-glow-center" />

      {/* High-fidelity 3D abstract vector tubes and glowing ribbons positioned around perimeter */}
      <svg
        className="auth-svg-canvas"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Main 3D tube gradient: hot pink / magenta into electric violet, deep royal blue, and cyan */}
          <linearGradient id="tubeGradRight" x1="1200" y1="0" x2="1100" y2="850" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="25%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#c026d3" />
            <stop offset="70%" stopColor="#7c3aed" />
            <stop offset="88%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>

          {/* Cylindrical 3D specular highlight along the tube ridge */}
          <linearGradient id="tubeHighlightRight" x1="1200" y1="0" x2="1100" y2="850" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="30%" stopColor="#fbcfe8" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#ddd6fe" stopOpacity="0.45" />
            <stop offset="85%" stopColor="#bae6fd" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.75" />
          </linearGradient>

          {/* Bottom-left torus gradient: magenta to electric blue */}
          <linearGradient id="torusGrad" x1="50" y1="600" x2="320" y2="860" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="40%" stopColor="#a855f7" />
            <stop offset="75%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>

          {/* Secondary background curve gradient */}
          <linearGradient id="leftCurveGrad" x1="0" y1="120" x2="300" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#ec4899" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.18" />
          </linearGradient>

          {/* Glowing 3D sphere radial gradient */}
          <radialGradient id="sphereGrad" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="35%" stopColor="#ec4899" />
            <stop offset="70%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#4c1d95" />
          </radialGradient>

          {/* Filters for volumetric atmospheric glow */}
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="deepAtmosphere" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="40" />
          </filter>

          <filter id="depthBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* 1. Deep atmospheric background glow layer (softened to let the glass card dominate) */}
        <g filter="url(#deepAtmosphere)" opacity="0.38">
          <circle cx="1260" cy="460" r="170" fill="#ec4899" />
          <circle cx="1160" cy="740" r="150" fill="#7c3aed" />
          <circle cx="180" cy="760" r="180" fill="#a855f7" />
          <circle cx="720" cy="70" r="110" fill="#c026d3" />
        </g>

        {/* 2. Top center 3D glowing sphere peeking above the glass panel top rim */}
        <g filter="url(#softGlow)" opacity="0.85">
          <circle cx="724" cy="65" r="46" fill="url(#sphereGrad)" />
          {/* Sphere specular shine */}
          <ellipse cx="710" cy="52" rx="14" ry="7" fill="#ffffff" opacity="0.75" />
        </g>

        {/* 3. Left secondary curved ribbon / loop at the outer edge */}
        <path
          d="M -70 360 C 70 300, 200 200, 220 70 C 230 -20, 150 -50, 90 -30"
          stroke="url(#leftCurveGrad)"
          strokeWidth="42"
          strokeLinecap="round"
          fill="none"
          filter="url(#depthBlur)"
          opacity="0.35"
        />

        {/* 4. Bottom-left 3D Torus / Ring (around bottom-left viewport edge) */}
        <g transform="rotate(-20 160 760)" opacity="0.85">
          {/* Torus shadow */}
          <ellipse
            cx="160"
            cy="760"
            rx="150"
            ry="72"
            stroke="#030514"
            strokeWidth="50"
            fill="none"
            opacity="0.6"
            filter="url(#depthBlur)"
          />
          {/* Torus base body */}
          <ellipse
            cx="160"
            cy="760"
            rx="150"
            ry="72"
            stroke="url(#torusGrad)"
            strokeWidth="46"
            fill="none"
            filter="url(#softGlow)"
          />
          {/* Torus top specular highlight */}
          <path
            d="M 40 740 C 90 695, 230 695, 280 740"
            stroke="#ffffff"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />
        </g>

        {/* 5. Main 3D glowing ribbon / tube looping on the right perimeter */}
        <g>
          {/* Volumetric ambient tube glow */}
          <path
            d="M 1260 -60 C 1410 130, 1470 390, 1330 570 C 1210 700, 1080 670, 1090 770 C 1105 870, 1270 930, 1390 890"
            stroke="url(#tubeGradRight)"
            strokeWidth="80"
            strokeLinecap="round"
            fill="none"
            opacity="0.22"
            filter="url(#deepAtmosphere)"
          />

          {/* Core 3D tube body */}
          <path
            d="M 1260 -60 C 1410 130, 1470 390, 1330 570 C 1210 700, 1080 670, 1090 770 C 1105 870, 1270 930, 1390 890"
            stroke="url(#tubeGradRight)"
            strokeWidth="62"
            strokeLinecap="round"
            fill="none"
            filter="url(#softGlow)"
          />

          {/* Cylindrical 3D highlight spine */}
          <path
            d="M 1266 -56 C 1414 132, 1472 388, 1334 566 C 1214 696, 1086 668, 1094 766 C 1108 864, 1268 924, 1384 886"
            stroke="url(#tubeHighlightRight)"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Crisp specular inner rim for photorealistic 3D tube feel */}
          <path
            d="M 1268 -54 C 1416 134, 1473 386, 1336 564 C 1220 692, 1090 666, 1096 764"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.55"
          />
        </g>
      </svg>
    </div>
  );
};

export default AuthBackground;
