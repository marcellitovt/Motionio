import React from 'react';
import { Mic } from 'lucide-react';
import { useCurrentFrame } from 'remotion';
import { FONTS } from '../theme/fonts';

interface AudioWaveformProps {
  promptLabel: string;
  barCount?: number;
  width?: number;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  promptLabel,
  barCount = 22,
  width = 860,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width,
        height: 92,
        borderRadius: 999,
        backgroundColor: '#141418',
        border: '2px solid rgba(255,255,255,0.14)',
        boxShadow: '0 22px 50px rgba(0,0,0,0.28)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px 0 18px',
        gap: 18,
      }}
    >
      {/* Glowing Mic Badge */}
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: 99,
          backgroundColor: '#ff4f28',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 24px rgba(255, 79, 40, 0.55)',
          flexShrink: 0,
        }}
      >
        <Mic size={28} color="#ffffff" strokeWidth={2.5} />
      </div>

      {/* Equalizer Bars */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          height: 52,
          flex: 1,
        }}
      >
        {Array.from({ length: barCount }).map((_, idx) => {
          const wave =
            Math.abs(Math.sin(frame * 0.32 + idx * 0.55)) * 0.72 +
            Math.abs(Math.cos(frame * 0.18 - idx * 0.9)) * 0.28;
          const height = Math.round(10 + wave * 36);
          return (
            <div
              key={idx}
              style={{
                width: 7,
                height,
                borderRadius: 99,
                backgroundColor: idx % 3 === 0 ? '#ff6f47' : '#ff4f28',
              }}
            />
          );
        })}
      </div>

      {/* Prompt Text */}
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 22,
          fontWeight: 600,
          color: '#f5f4f0',
          backgroundColor: 'rgba(255,255,255,0.08)',
          padding: '10px 18px',
          borderRadius: 14,
          whiteSpace: 'nowrap',
        }}
      >
        &ldquo;{promptLabel}&rdquo;
      </div>
    </div>
  );
};
