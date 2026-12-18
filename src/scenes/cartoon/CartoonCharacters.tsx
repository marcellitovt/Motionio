import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type CartoonRole =
  | 'bima'
  | 'ibu'
  | 'om'
  | 'raka'
  | 'tante'
  | 'sepupu'
  | 'klien'
  | 'ceo'
  | 'pacar'
  | 'mertua';
export type CartoonExpression = 'calm' | 'happy' | 'worried' | 'sweat' | 'smug' | 'angryRed' | 'tired';
export type CartoonPose =
  | 'idle'
  | 'pointRight'
  | 'pointLeft'
  | 'waveUp'
  | 'holdPhone'
  | 'phoneCall'
  | 'fingersThree'
  | 'scratchHead'
  | 'holdRouter'
  | 'eatBowl'
  | 'thumbsUp'
  | 'holdLaptop'
  | 'holdCoffee'
  | 'crossArms'
  | 'waveBow';

export interface CartoonCharacterProps {
  role: CartoonRole;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  expression?: CartoonExpression;
  pose?: CartoonPose;
  mouthVariant?: 'closed' | 'open' | 'wide';
  isBlinking?: boolean;
  seated?: boolean;
  hideLegs?: boolean;
  idleBobSeed?: number;
}

interface RoleStyle {
  shirtColor: string;
  shirtShade: string;
  hairColor: string;
  skinColor: string;
  skinShade: string;
  hairType: 'messy' | 'hijabMauve' | 'flattop' | 'spiky' | 'hijabOchre' | 'crop' | 'slick' | 'silverPart' | 'bob';
  hijabShade?: string;
  glassesType?: 'shades' | 'round' | 'halfRim';
  tieColor?: string;
  batikVest?: boolean;
}

const ROLE_STYLES: Record<CartoonRole, RoleStyle> = {
  bima: {
    shirtColor: '#2d8c8b',
    shirtShade: '#216b6a',
    hairColor: '#36261f',
    skinColor: '#efd0b5',
    skinShade: '#dfba9a',
    hairType: 'messy',
  },
  ibu: {
    shirtColor: '#756378',
    shirtShade: '#5d4d60',
    hairColor: '#66546a',
    hijabShade: '#514155',
    skinColor: '#efd0b5',
    skinShade: '#dfba9a',
    hairType: 'hijabMauve',
  },
  om: {
    shirtColor: '#814437',
    shirtShade: '#663329',
    hairColor: '#2e211b',
    skinColor: '#e8c4a6',
    skinShade: '#d5ad8d',
    hairType: 'flattop',
  },
  raka: {
    shirtColor: '#846550',
    shirtShade: '#694e3c',
    hairColor: '#34241d',
    skinColor: '#eccab0',
    skinShade: '#dab394',
    hairType: 'spiky',
  },
  tante: {
    shirtColor: '#c29352',
    shirtShade: '#a4793e',
    hairColor: '#b48647',
    hijabShade: '#966c35',
    skinColor: '#efd0b5',
    skinShade: '#dfba9a',
    hairType: 'hijabOchre',
  },
  sepupu: {
    shirtColor: '#728258',
    shirtShade: '#5a6844',
    hairColor: '#382820',
    skinColor: '#eccab0',
    skinShade: '#dab394',
    hairType: 'crop',
  },
  klien: {
    shirtColor: '#39414f',
    shirtShade: '#252b36',
    hairColor: '#241a15',
    skinColor: '#eccab0',
    skinShade: '#dab394',
    hairType: 'slick',
    glassesType: 'shades',
  },
  ceo: {
    shirtColor: '#2b3440',
    shirtShade: '#1d242e',
    hairColor: '#484f5c',
    skinColor: '#efd0b5',
    skinShade: '#dfba9a',
    hairType: 'silverPart',
    glassesType: 'round',
    tieColor: '#c24135',
  },
  pacar: {
    shirtColor: '#cb6f62',
    shirtShade: '#ab574b',
    hairColor: '#34221b',
    skinColor: '#f3d6bc',
    skinShade: '#e3bf9e',
    hairType: 'bob',
  },
  mertua: {
    shirtColor: '#4e5d44',
    shirtShade: '#3a4632',
    hairColor: '#9aa3ad',
    skinColor: '#e8c4a6',
    skinShade: '#d5ad8d',
    hairType: 'silverPart',
    glassesType: 'halfRim',
    batikVest: true,
  },
};

const INK = '#241b16';

export const CartoonCharacter: React.FC<CartoonCharacterProps> = ({
  role,
  x,
  y,
  scale = 1,
  flipX = false,
  expression = 'calm',
  pose = 'idle',
  mouthVariant = 'closed',
  isBlinking = false,
  seated = false,
  hideLegs = false,
  idleBobSeed = 0,
}) => {
  const frame = useCurrentFrame();
  const cfg = ROLE_STYLES[role];

  const bob = Math.sin(frame * 0.11 + idleBobSeed) * 3.5;
  const armSway = Math.sin(frame * 0.09 + idleBobSeed * 2) * 4;
  const waveLift = Math.sin(frame * 0.22) * 6;
  const angryShakeX =
    expression === 'angryRed' ? Math.sin(frame * 1.4) * 3.5 : 0;
  const spoonBob =
    pose === 'eatBowl' ? Math.sin(frame * 0.28) * 14 : 0;

  const isAngry = expression === 'angryRed';
  const headSkin = isAngry ? '#dd514b' : cfg.skinColor;
  const headShade = isAngry ? '#c63d38' : cfg.skinShade;
  const hasHijab = cfg.hairType === 'hijabMauve' || cfg.hairType === 'hijabOchre';
  const hasBobHair = cfg.hairType === 'bob';

  const renderMouth = () => {
    if (isAngry) {
      if (mouthVariant === 'closed') {
        return (
          <path
            d="M 152 214 Q 180 202 208 214"
            fill="none"
            stroke={INK}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        );
      }
      return (
        <g>
          <rect
            x="150"
            y="202"
            width="60"
            height={mouthVariant === 'wide' ? 28 : 22}
            rx="11"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="5"
          />
          <line x1="165" y1="203" x2="165" y2={mouthVariant === 'wide' ? 229 : 223} stroke={INK} strokeWidth="3" />
          <line x1="180" y1="203" x2="180" y2={mouthVariant === 'wide' ? 229 : 223} stroke={INK} strokeWidth="3" />
          <line x1="195" y1="203" x2="195" y2={mouthVariant === 'wide' ? 229 : 223} stroke={INK} strokeWidth="3" />
        </g>
      );
    }

    if (mouthVariant === 'open' || mouthVariant === 'wide') {
      const h = mouthVariant === 'wide' ? 24 : 17;
      const w = mouthVariant === 'wide' ? 30 : 24;
      return (
        <g>
          <ellipse
            cx="180"
            cy="210"
            rx={w / 2}
            ry={h / 2}
            fill="#471d1a"
            stroke={INK}
            strokeWidth="4.5"
          />
          <ellipse cx="180" cy={210 + h * 0.25} rx={w * 0.32} ry={h * 0.22} fill="#e87a7a" />
        </g>
      );
    }

    if (expression === 'happy' || expression === 'smug') {
      return (
        <path
          d="M 164 206 Q 180 218 196 206"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
      );
    }

    if (expression === 'worried' || expression === 'sweat' || expression === 'tired') {
      return (
        <path
          d="M 166 214 Q 180 205 194 214"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
      );
    }

    return (
      <path
        d="M 168 209 Q 180 213 192 209"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
    );
  };

  const renderBrows = () => {
    if (isAngry) {
      return (
        <g stroke={INK} strokeWidth="6" strokeLinecap="round">
          <line x1="138" y1="154" x2="164" y2="168" />
          <line x1="222" y1="154" x2="196" y2="168" />
        </g>
      );
    }
    if (expression === 'worried' || expression === 'sweat' || expression === 'tired') {
      return (
        <g stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M 138 164 Q 152 154 162 159" />
          <path d="M 198 159 Q 208 154 222 164" />
        </g>
      );
    }
    if (expression === 'smug') {
      return (
        <g stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M 140 160 Q 152 154 164 159" />
          <path d="M 196 154 Q 208 148 220 156" />
        </g>
      );
    }
    return (
      <g stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M 140 160 Q 152 153 163 159" />
        <path d="M 197 159 Q 208 153 220 160" />
      </g>
    );
  };

  const renderEyes = () => {
    if (isBlinking) {
      return (
        <g stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M 142 178 Q 152 184 162 178" />
          <path d="M 198 178 Q 208 184 218 178" />
        </g>
      );
    }
    if (isAngry || expression === 'worried' || expression === 'sweat') {
      return (
        <g>
          <ellipse cx="152" cy="178" rx="11" ry="11.5" fill="#ffffff" stroke={INK} strokeWidth="4.2" />
          <circle cx="153" cy="179" r="4.5" fill={INK} />
          <ellipse cx="208" cy="178" rx="11" ry="11.5" fill="#ffffff" stroke={INK} strokeWidth="4.2" />
          <circle cx="207" cy="179" r="4.5" fill={INK} />
        </g>
      );
    }
    if (expression === 'happy') {
      return (
        <g stroke={INK} strokeWidth="5.2" strokeLinecap="round" fill="none">
          <path d="M 142 180 Q 152 171 162 180" />
          <path d="M 198 180 Q 208 171 218 180" />
        </g>
      );
    }
    return (
      <g>
        <circle cx="152" cy="178" r="6" fill={INK} />
        <circle cx="208" cy="178" r="6" fill={INK} />
      </g>
    );
  };

  const renderHairBack = () => {
    if (hasBobHair) {
      return (
        <path
          d="M 88 178 C 88 100 124 84 180 84 C 236 84 272 100 272 178 L 266 254 C 254 268 232 272 216 266 L 144 266 C 128 272 106 268 94 254 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    }
    if (!hasHijab) return null;
    return (
      <g>
        {/* Outer hijab hood behind head and draping onto upper chest */}
        <path
          d="M 88 172 C 88 100 122 86 180 86 C 238 86 272 100 272 172 L 266 254 C 254 274 224 282 180 282 C 136 282 106 274 94 254 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M 94 254 C 106 274 136 282 180 282 C 218 282 246 274 260 258 C 238 266 208 268 180 268 C 142 268 112 264 94 254 Z"
          fill={cfg.hijabShade}
        />
      </g>
    );
  };

  const renderHairFront = () => {
    if (hasHijab) {
      return (
        <path
          d="M 103 166 C 108 116 140 105 180 105 C 220 105 252 116 257 166 C 232 138 206 130 180 130 C 154 130 128 138 103 166 Z"
          fill={cfg.hijabShade}
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      );
    }
    if (cfg.hairType === 'flattop') {
      return (
        <path
          d="M 96 154 L 100 106 C 102 92 120 88 180 88 C 240 88 258 92 260 106 L 264 154 C 246 132 222 126 180 126 C 138 126 114 132 96 154 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    }
    if (cfg.hairType === 'spiky') {
      return (
        <path
          d="M 98 158 L 104 114 L 128 96 L 146 114 L 170 86 L 192 112 L 216 90 L 236 114 L 258 102 L 262 158 C 242 138 214 130 180 130 C 146 130 118 138 98 158 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    }
    if (cfg.hairType === 'crop') {
      return (
        <path
          d="M 96 156 C 98 104 136 86 180 86 C 224 86 262 104 264 156 C 248 130 220 122 184 126 C 154 129 118 134 96 156 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    }
    if (cfg.hairType === 'bob') {
      return (
        <path
          d="M 96 164 C 98 104 134 86 180 86 C 226 86 262 104 264 164 C 244 136 216 126 192 134 L 178 148 L 166 132 C 138 128 112 140 96 164 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    }
    if (cfg.hairType === 'slick') {
      return (
        <path
          d="M 96 154 C 92 98 134 74 190 78 C 238 82 266 106 264 156 C 246 130 218 122 178 124 C 142 126 112 136 96 154 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    }
    if (cfg.hairType === 'silverPart') {
      return (
        <path
          d="M 96 154 C 96 100 132 84 180 84 C 228 84 264 100 264 154 C 244 132 214 124 180 124 C 146 124 116 132 96 154 Z"
          fill={cfg.hairColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    }
    // Messy Bima hair with cute center-side swept tuft
    return (
      <path
        d="M 95 162 C 94 102 130 82 180 82 C 232 82 266 102 265 162 C 250 138 228 130 202 134 L 188 148 L 174 132 C 144 130 116 140 95 162 Z"
        fill={cfg.hairColor}
        stroke={INK}
        strokeWidth="6"
        strokeLinejoin="round"
      />
    );
  };

  const renderSmartphone = (px: number, py: number, rotDeg = -14) => (
    <g transform={`translate(${px}, ${py}) rotate(${rotDeg})`}>
      <rect x="-18" y="-32" width="36" height="64" rx="7" fill="#313946" stroke={INK} strokeWidth="4.5" />
      <rect x="-12" y="-23" width="24" height="44" rx="3" fill="#bae6fd" />
      <line x1="-7" y1="-13" x2="8" y2="-13" stroke="#0369a1" strokeWidth="3" strokeLinecap="round" />
      <line x1="-7" y1="-5" x2="5" y2="-5" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="-7" y1="3" x2="9" y2="3" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );

  const renderRouter = (rx: number, ry: number) => (
    <g transform={`translate(${rx}, ${ry})`}>
      <line x1="-18" y1="-10" x2="-22" y2="-40" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <line x1="18" y1="-10" x2="22" y2="-40" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="-34" y="-12" width="68" height="26" rx="7" fill="#e2e8f0" stroke={INK} strokeWidth="4.5" />
      <circle cx="-16" cy="1" r="4" fill="#22c55e" />
      <circle cx="0" cy="1" r="4" fill="#f59e0b" />
      <circle cx="16" cy="1" r="4" fill="#ef4444" />
    </g>
  );

  const renderLegs = () => {
    if (seated) {
      return (
        <g>
          {/* Seated thighs + hanging lower shins */}
          <path d="M 152 380 L 152 436 L 146 476" fill="none" stroke={INK} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 208 380 L 208 436 L 214 476" fill="none" stroke={INK} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="142" cy="482" rx="18" ry="9" fill="#3a2c24" stroke={INK} strokeWidth="4.5" />
          <ellipse cx="218" cy="482" rx="18" ry="9" fill="#3a2c24" stroke={INK} strokeWidth="4.5" />
        </g>
      );
    }
    return (
      <g>
        <line x1="154" y1="382" x2="152" y2="486" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
        <line x1="206" y1="382" x2="208" y2="486" stroke={INK} strokeWidth="9.5" strokeLinecap="round" />
        <ellipse cx="145" cy="492" rx="18" ry="9.5" fill="#3a2c24" stroke={INK} strokeWidth="4.5" />
        <ellipse cx="215" cy="492" rx="18" ry="9.5" fill="#3a2c24" stroke={INK} strokeWidth="4.5" />
      </g>
    );
  };

  const renderArms = () => {
    // Left arm default (screen left on character)
    let leftArm = (
      <g>
        <path
          d={`M 122 276 Q 94 316 ${96 + armSway * 0.4} 352`}
          fill="none"
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx={96 + armSway * 0.4} cy="356" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
      </g>
    );

    // Right arm variations
    let rightArm = (
      <g>
        <path
          d={`M 238 276 Q 266 316 ${264 - armSway * 0.4} 352`}
          fill="none"
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx={264 - armSway * 0.4} cy="356" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
      </g>
    );

    if (pose === 'pointRight') {
      rightArm = (
        <g>
          <path
            d={`M 238 282 L 298 ${278 + waveLift * 0.5}`}
            fill="none"
            stroke={INK}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="304" cy={278 + waveLift * 0.5} r="11" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'pointLeft') {
      leftArm = (
        <g>
          <path
            d={`M 122 282 L 62 ${278 + waveLift * 0.5}`}
            fill="none"
            stroke={INK}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="56" cy={278 + waveLift * 0.5} r="11" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'waveUp') {
      leftArm = (
        <g>
          <path
            d={`M 122 276 Q 82 260 ${72} ${222 + waveLift}`}
            fill="none"
            stroke={INK}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="72" cy={218 + waveLift} r="11.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'fingersThree') {
      leftArm = (
        <g>
          <path
            d="M 122 276 L 78 242"
            fill="none"
            stroke={INK}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <line x1="72" y1="226" x2="68" y2="208" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          <line x1="78" y1="224" x2="78" y2="205" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          <line x1="84" y1="226" x2="88" y2="209" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="78" cy="236" r="11.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'holdPhone') {
      rightArm = (
        <g>
          <path
            d="M 238 280 Q 272 308 262 284"
            fill="none"
            stroke={INK}
            strokeWidth="9"
            strokeLinecap="round"
          />
          {renderSmartphone(272, 274, 14)}
          <circle cx="262" cy="284" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'phoneCall') {
      leftArm = (
        <g>
          <path
            d="M 122 276 Q 76 266 94 198"
            fill="none"
            stroke={INK}
            strokeWidth="9"
            strokeLinecap="round"
          />
          {renderSmartphone(86, 186, -10)}
          <circle cx="94" cy="196" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'scratchHead') {
      leftArm = (
        <g>
          <path
            d="M 122 276 Q 72 240 100 146"
            fill="none"
            stroke={INK}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx="102" cy="144" r="11" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'holdRouter') {
      rightArm = (
        <g>
          <path d="M 238 280 Q 276 306 270 286" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          {renderRouter(280, 278)}
          <circle cx="268" cy="288" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'eatBowl') {
      // Arms rendered behind torso, while the noodle bowl & spoon render in foreground after torso
      leftArm = (
        <path
          d={`M 124 282 Q 86 270 ${126} ${232 + spoonBob * 0.7}`}
          fill="none"
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
        />
      );
      rightArm = (
        <path d="M 238 282 Q 254 316 218 308" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      );
    } else if (pose === 'thumbsUp') {
      rightArm = (
        <g>
          <path d="M 238 278 L 284 252" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <rect x="281" y="232" width="11" height="18" rx="5" fill={cfg.skinColor} stroke={INK} strokeWidth="4" />
          <circle cx="286" cy="252" r="11" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'holdLaptop') {
      rightArm = (
        <g>
          <path d="M 238 282 Q 272 308 264 288" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <g transform="translate(274, 282) rotate(-10)">
            <rect x="-26" y="-20" width="52" height="36" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="4.5" />
            <circle cx="0" cy="-2" r="4.5" fill="#64748b" />
          </g>
          <circle cx="264" cy="288" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'holdCoffee') {
      rightArm = (
        <g>
          <path d="M 238 282 Q 276 306 270 282" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <g transform="translate(280, 272)">
            <polygon points="-13,-14 13,-14 10,16 -10,16" fill="#faf4e8" stroke={INK} strokeWidth="4" />
            <rect x="-15" y="-20" width="30" height="7" rx="3" fill="#475569" stroke={INK} strokeWidth="3.5" />
          </g>
          <circle cx="266" cy="282" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'waveBow') {
      leftArm = (
        <g>
          <path d={`M 122 276 Q 82 260 72 ${234 + waveLift * 0.4}`} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <circle cx="72" cy={230 + waveLift * 0.4} r="11" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
      rightArm = (
        <g>
          <path d={`M 238 276 Q 278 260 288 ${234 - waveLift * 0.4}`} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <circle cx="288" cy={230 - waveLift * 0.4} r="11" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
        </g>
      );
    } else if (pose === 'crossArms') {
      leftArm = <path d="M 122 276 Q 112 310 132 320" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />;
      rightArm = <path d="M 238 276 Q 248 310 228 320" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />;
    }

    return (
      <g>
        {leftArm}
        {rightArm}
      </g>
    );
  };

  const scaleX = flipX ? -scale : scale;
  const totalShiftX = x + angryShakeX;
  const totalShiftY = y + bob;

  return (
    <div
      style={{
        position: 'absolute',
        left: totalShiftX,
        top: totalShiftY,
        width: 360,
        height: 540,
        transform: `translate(-50%, -100%) scale(${scaleX}, ${scale})`,
        transformOrigin: '50% 100%',
        pointerEvents: 'none',
      }}
    >
      <svg width="360" height="540" viewBox="0 0 360 540" overflow="visible">
        {/* Ground shadow */}
        {!seated && !hideLegs ? (
          <ellipse cx="180" cy="498" rx="68" ry="12" fill="rgba(22, 16, 12, 0.25)" />
        ) : null}

        {!hideLegs ? renderLegs() : null}
        {renderArms()}

        {/* Rounded comic shirt torso */}
        <path
          d="M 124 274 C 122 252 146 244 180 244 C 214 244 238 252 236 274 L 246 378 C 246 388 224 394 180 394 C 136 394 114 388 114 378 Z"
          fill={cfg.shirtColor}
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Subtle shading along right side of torso */}
        <path
          d="M 210 247 C 228 252 237 260 236 274 L 245 376 C 245 384 230 390 206 392 C 216 364 218 296 210 247 Z"
          fill={cfg.shirtShade}
          opacity="0.72"
        />

        {/* Suit tie or batik collar trim */}
        {cfg.tieColor ? (
          <g>
            <polygon points="164,246 180,266 196,246" fill="#f8fafc" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="174,262 186,262 190,340 180,354 170,340" fill={cfg.tieColor} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        ) : null}
        {cfg.batikVest ? (
          <g>
            <path d="M 152 246 L 166 286 L 180 264 L 194 286 L 208 246" fill="#d9a441" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <line x1="180" y1="264" x2="180" y2="392" stroke={INK} strokeWidth="4" />
          </g>
        ) : null}

        {/* Foreground crossArms pose */}
        {pose === 'crossArms' ? (
          <g>
            <path d="M 122 308 Q 180 330 238 308" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
            <path d="M 128 322 Q 180 302 232 322" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
            <circle cx="132" cy="316" r="10" fill={cfg.skinColor} stroke={INK} strokeWidth="4" />
            <circle cx="228" cy="316" r="10" fill={cfg.skinColor} stroke={INK} strokeWidth="4" />
          </g>
        ) : null}

        {/* Foreground eatBowl prop + hands drawn above torso */}
        {pose === 'eatBowl' ? (
          <g>
            <path d="M 146 294 Q 190 346 234 294 Z" fill="#f2dfc0" stroke={INK} strokeWidth="4.5" />
            <ellipse cx="190" cy="294" rx="44" ry="13" fill="#f7c873" stroke={INK} strokeWidth="4.5" />
            <path d="M 166 292 Q 190 283 214 292" fill="none" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="228" cy="308" r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
            <line
              x1="124"
              y1={234 + spoonBob * 0.7}
              x2="164"
              y2={220 + spoonBob * 0.55}
              stroke="#e2e8f0"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <ellipse
              cx="166"
              cy={218 + spoonBob * 0.55}
              rx="8.5"
              ry="5"
              fill="#f7c873"
              stroke={INK}
              strokeWidth="2.5"
            />
            <circle cx="122" cy={236 + spoonBob * 0.7} r="10.5" fill={cfg.skinColor} stroke={INK} strokeWidth="4.5" />
          </g>
        ) : null}

        {renderHairBack()}

        {/* Large rounded head */}
        <path
          d="M 96 172 C 96 112 132 94 180 94 C 228 94 264 112 264 172 C 264 226 226 250 180 250 C 134 250 96 226 96 172 Z"
          fill={headSkin}
          stroke={INK}
          strokeWidth="6"
        />
        {/* Warm side face shading */}
        <path
          d="M 232 114 C 252 128 261 150 261 172 C 261 218 228 242 186 246 C 216 232 238 202 238 164 C 238 144 235 128 232 114 Z"
          fill={headShade}
          opacity="0.58"
        />

        {renderHairFront()}
        {renderBrows()}
        {renderEyes()}

        {/* Glasses / Sunglasses overlays */}
        {cfg.glassesType === 'shades' && !isAngry ? (
          <g>
            <rect x="128" y="164" width="44" height="26" rx="7" fill="#18181b" stroke={INK} strokeWidth="4.5" />
            <rect x="188" y="164" width="44" height="26" rx="7" fill="#18181b" stroke={INK} strokeWidth="4.5" />
            <line x1="172" y1="174" x2="188" y2="174" stroke={INK} strokeWidth="4.5" />
            <line x1="136" y1="171" x2="148" y2="183" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
            <line x1="196" y1="171" x2="208" y2="183" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          </g>
        ) : null}
        {cfg.glassesType === 'round' ? (
          <g fill="none" stroke={INK} strokeWidth="4">
            <circle cx="152" cy="178" r="18" />
            <circle cx="208" cy="178" r="18" />
            <line x1="170" y1="178" x2="190" y2="178" />
          </g>
        ) : null}
        {cfg.glassesType === 'halfRim' ? (
          <g fill="none" stroke={INK} strokeWidth="4">
            <rect x="132" y="166" width="38" height="22" rx="5" />
            <rect x="190" y="166" width="38" height="22" rx="5" />
            <line x1="170" y1="174" x2="190" y2="174" />
          </g>
        ) : null}

        {/* Subtle tired eye bags */}
        {expression === 'tired' ? (
          <g stroke="#7a5862" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.7">
            <path d="M 142 189 Q 152 194 162 189" />
            <path d="M 198 189 Q 208 194 218 189" />
          </g>
        ) : null}

        {renderMouth()}

        {/* Nervous sweat drop */}
        {expression === 'sweat' || expression === 'worried' ? (
          <g transform="translate(232, 134)">
            <path
              d="M 0 0 C 8 12 13 20 13 26 C 13 33 7 38 0 38 C -7 38 -13 33 -13 26 C -13 20 -8 12 0 0 Z"
              fill="#7dd3fc"
              stroke={INK}
              strokeWidth="4"
            />
            <circle cx="-4" cy="24" r="3" fill="#ffffff" />
          </g>
        ) : null}

        {/* Subtle shock lines for angryRed */}
        {isAngry ? (
          <g stroke="#fbbf24" strokeWidth="5" strokeLinecap="round">
            <line x1="86" y1="96" x2="72" y2="82" />
            <line x1="274" y1="96" x2="288" y2="82" />
            <line x1="180" y1="68" x2="180" y2="50" />
          </g>
        ) : null}
      </svg>
    </div>
  );
};
