import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const NeoBrutalBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const floatSlow = Math.sin(frame * 0.05) * 6;
  const spin = (frame * 0.8) % 360;

  return (
    <AbsoluteFill style={{ backgroundColor: '#fafaf7', overflow: 'hidden' }}>
      {/* Clean crisp graph paper grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, #e7e7e2 1.5px, transparent 1.5px),
            linear-gradient(to bottom, #e7e7e2 1.5px, transparent 1.5px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Top-right black squiggle */}
      <svg
        width="72"
        height="48"
        viewBox="0 0 72 48"
        fill="none"
        style={{
          position: 'absolute',
          top: 90 + floatSlow * 0.5,
          right: 68,
        }}
      >
        <path
          d="M6 26C14 10 22 10 30 26C38 42 46 42 62 18"
          stroke="#111114"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Left yellow 4-point sparkle */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        style={{
          position: 'absolute',
          top: 230 - floatSlow * 0.6,
          left: 34,
        }}
      >
        <path
          d="M22 3L26.5 17.5L41 22L26.5 26.5L22 41L17.5 26.5L3 22L17.5 17.5L22 3Z"
          fill="#fadd46"
          stroke="#111114"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </svg>

      {/* Right dashed circle */}
      <svg
        width="54"
        height="54"
        viewBox="0 0 54 54"
        fill="none"
        style={{
          position: 'absolute',
          top: 940,
          right: 20,
          transform: `rotate(${spin}deg)`,
        }}
      >
        <circle
          cx="27"
          cy="27"
          r="20"
          stroke="#111114"
          strokeWidth="3.2"
          strokeDasharray="7 7"
        />
      </svg>

      {/* Left X doodle */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        style={{
          position: 'absolute',
          top: 980,
          left: 26,
        }}
      >
        <path
          d="M6 6L26 26M26 6L6 26"
          stroke="#111114"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-left squiggle */}
      <svg
        width="46"
        height="72"
        viewBox="0 0 46 72"
        fill="none"
        style={{
          position: 'absolute',
          bottom: 130 + floatSlow * 0.4,
          left: 34,
        }}
      >
        <path
          d="M20 6C34 16 34 26 20 36C6 46 6 56 22 66"
          stroke="#111114"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-right yellow sparkle */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        style={{
          position: 'absolute',
          bottom: 185 - floatSlow * 0.5,
          right: 36,
        }}
      >
        <path
          d="M20 3L24 16L37 20L24 24L20 37L16 24L3 20L16 16L20 3Z"
          fill="#fadd46"
          stroke="#111114"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </svg>
    </AbsoluteFill>
  );
};
