import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

export interface CursorWaypoint {
  frame: number;
  x: number;
  y: number;
  click?: boolean;
}

interface AnimatedCursorProps {
  waypoints: CursorWaypoint[];
  size?: number;
}

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  waypoints,
  size = 44,
}) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return null;

  const frames = waypoints.map((w) => w.frame);
  const xs = waypoints.map((w) => w.x);
  const ys = waypoints.map((w) => w.y);

  const x =
    waypoints.length === 1
      ? xs[0]
      : interpolate(frame, frames, xs, {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        });

  const y =
    waypoints.length === 1
      ? ys[0]
      : interpolate(frame, frames, ys, {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        });

  // Check active click ripple
  const activeClick = waypoints.find(
    (w) => w.click && frame >= w.frame && frame < w.frame + 16
  );
  const clickLocal = activeClick ? frame - activeClick.frame : -1;
  const cursorScale =
    clickLocal >= 0 && clickLocal < 8
      ? interpolate(clickLocal, [0, 3, 8], [1, 0.78, 1])
      : 1;

  const rippleScale =
    clickLocal >= 0 ? interpolate(clickLocal, [0, 15], [0.2, 2.2]) : 0;
  const rippleOpacity =
    clickLocal >= 0 ? interpolate(clickLocal, [0, 15], [0.85, 0]) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 60,
        transform: `translate(-4px, -4px)`,
      }}
    >
      {activeClick ? (
        <div
          style={{
            position: 'absolute',
            left: -20,
            top: -20,
            width: 44,
            height: 44,
            borderRadius: 99,
            border: '4px solid #ff4f28',
            opacity: rippleOpacity,
            transform: `scale(${rippleScale})`,
          }}
        />
      ) : null}

      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        style={{
          transform: `scale(${cursorScale})`,
          filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.4))',
        }}
      >
        <path
          d="M6 3L25 17.5L16.2 19L20.5 27.5L16.8 29.2L12.5 20.8L6 26V3Z"
          fill="#ffffff"
          stroke="#111115"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
