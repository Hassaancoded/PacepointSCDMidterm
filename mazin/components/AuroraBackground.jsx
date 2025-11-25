// AuroraBackground.jsx
import React from 'react';

export default function AuroraBackground() {
  return (
    <svg
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="50" />
        </filter>
      </defs>
      <g filter="url(#blur)">
        <path
          fill="#3A29FF"
          d="M0 0h500v500H0z"
          style={{ animation: 'moveAurora1 8s ease-in-out infinite alternate' }}
        />
        <path
          fill="#FF94B4"
          d="M400 300h500v500H400z"
          style={{ animation: 'moveAurora2 8s ease-in-out infinite alternate' }}
        />
        <path
          fill="#FF3232"
          d="M900 0h540v540H900z"
          style={{ animation: 'moveAurora3 8s ease-in-out infinite alternate' }}
        />
      </g>

      <style>{`
        @keyframes moveAurora1 {
          0% { transform: translate(0,0); }
          100% { transform: translate(20px, 40px); }
        }
        @keyframes moveAurora2 {
          0% { transform: translate(0,0); }
          100% { transform: translate(-15px, 30px); }
        }
        @keyframes moveAurora3 {
          0% { transform: translate(0,0); }
          100% { transform: translate(-10px, 20px); }
        }
      `}</style>
    </svg>
  );
}
