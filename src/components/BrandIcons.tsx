import React from 'react';

interface IconProps {
  size?: number;
}

export const OpenCodeLogo: React.FC<IconProps> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 72 72" fill="none">
    <rect width="72" height="72" rx="18" fill="#18181D" stroke="#30303A" strokeWidth="2" />
    <path
      d="M21 26L32 36L21 46"
      stroke="#FF4F28"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="37" y="42" width="15" height="5" rx="2.5" fill="#F5F4F0" />
  </svg>
);

export const OllamaLogo: React.FC<IconProps> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 72 72" fill="none">
    <rect width="72" height="72" rx="18" fill="#FFFFFF" stroke="#18181D" strokeWidth="2.5" />
    {/* Minimalist stylized llama head silhouette */}
    <path
      d="M24 20C24 16 28 14 30 18L31 24H41L42 18C44 14 48 16 48 20V32C51 35 52 40 50 46C48 52 42 55 36 55C30 55 24 52 22 46C20 40 21 35 24 32V20Z"
      fill="#141418"
    />
    <circle cx="30.5" cy="36" r="2.6" fill="#FFFFFF" />
    <circle cx="41.5" cy="36" r="2.6" fill="#FFFFFF" />
    <ellipse cx="36" cy="44" rx="5.5" ry="4" fill="#FF4F28" />
  </svg>
);

export const CloudAiLogo: React.FC<IconProps> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 72 72" fill="none">
    <rect width="72" height="72" rx="18" fill="#2563EB" />
    <path
      d="M24 46H47C51.4 46 55 42.4 55 38C55 33.9 51.9 30.6 47.9 30.1C46.5 24.3 41.3 20 35 20C27.8 20 22 25.8 22 33C22 33.4 22 33.8 22.1 34.2C18.6 35.1 16 38.2 16 42C16 44.2 17.8 46 24 46Z"
      fill="#FFFFFF"
    />
    <text
      x="36"
      y="39"
      textAnchor="middle"
      fill="#2563EB"
      fontSize="11"
      fontWeight="800"
      fontFamily="sans-serif"
    >
      $200
    </text>
  </svg>
);

export const AppleGlyph: React.FC<IconProps & { color?: string }> = ({
  size = 44,
  color = '#141416',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
  </svg>
);

export const WindowsGlyph: React.FC<IconProps & { color?: string }> = ({
  size = 42,
  color = '#141416',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M3 5.45L10.94 4.35V11.4H3V5.45ZM11.91 4.21L21 2.95V11.4H11.91V4.21ZM3 12.37H10.94V19.45L3 18.35V12.37ZM11.91 12.37H21V20.85L11.91 19.59V12.37Z" />
  </svg>
);

export const LinuxGlyph: React.FC<IconProps> = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <ellipse cx="24" cy="27" rx="13" ry="15" fill="#18181D" />
    <ellipse cx="24" cy="29" rx="8.5" ry="10.5" fill="#F8FAFC" />
    <circle cx="24" cy="14" r="8.5" fill="#18181D" />
    <circle cx="20.8" cy="13" r="2.1" fill="#FFFFFF" />
    <circle cx="27.2" cy="13" r="2.1" fill="#FFFFFF" />
    <circle cx="21" cy="13" r="1" fill="#18181D" />
    <circle cx="27" cy="13" r="1" fill="#18181D" />
    <path d="M20 17L24 20.5L28 17Z" fill="#F59E0B" />
    <ellipse cx="18" cy="42" rx="4.5" ry="2.4" fill="#F59E0B" />
    <ellipse cx="30" cy="42" rx="4.5" ry="2.4" fill="#F59E0B" />
  </svg>
);
