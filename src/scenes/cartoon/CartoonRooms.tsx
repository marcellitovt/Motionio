import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export type CartoonRoomVariant =
  | 'livingDay'
  | 'deskNight'
  | 'bedroomNight'
  | 'streetDay'
  | 'cafeDay'
  | 'banquetHall'
  | 'mertuaLiving'
  | 'closeupLiving'
  | 'closeupNight'
  | 'closeupBedroom'
  | 'closeupStreet'
  | 'closeupCafe'
  | 'closeupBanquet'
  | 'closeupMertua';

interface CartoonRoomProps {
  variant: CartoonRoomVariant;
  showClock?: boolean;
  showTableCups?: boolean;
  showScooter?: boolean;
  scooterSmoke?: boolean;
  showChairInCenter?: boolean;
}

const INK = '#241b16';

export const CartoonRoom: React.FC<CartoonRoomProps> = ({
  variant,
  showClock = false,
  showTableCups = false,
  showScooter = false,
  scooterSmoke = false,
  showChairInCenter = false,
}) => {
  const frame = useCurrentFrame();
  const smokeDrift = (frame * 1.4) % 45;
  const screenPulse = 0.22 + Math.sin(frame * 0.14) * 0.06;

  if (variant === 'livingDay') {
    return (
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Warm interior wall */}
          <rect width="1080" height="1480" fill="#d9c6a5" />
          {/* Warm ceiling lamp wash */}
          <ellipse cx="540" cy="480" rx="520" ry="420" fill="#efe2c8" opacity="0.55" />
          {/* Top ceiling trim & bottom wooden dado */}
          <rect y="0" width="1080" height="72" fill="#9c7959" stroke={INK} strokeWidth="5" />
          <rect y="1140" width="1080" height="340" fill="#b48f6b" stroke={INK} strokeWidth="5" />
          <rect y="1480" width="1080" height="440" fill="#825f43" stroke={INK} strokeWidth="5" />

          {/* Left window + warm sunlit pane */}
          <rect x="64" y="250" width="330" height="490" rx="8" fill="#efe4c6" stroke={INK} strokeWidth="6" />
          <rect x="82" y="268" width="294" height="454" fill="#f7eed3" stroke="#7d5c42" strokeWidth="14" />
          <line x1="229" y1="268" x2="229" y2="722" stroke="#7d5c42" strokeWidth="10" />
          <line x1="82" y1="495" x2="376" y2="495" stroke="#7d5c42" strokeWidth="10" />
          {/* Soft curtain panels */}
          <path d="M 64 250 L 148 250 Q 124 495 144 740 L 64 740 Z" fill="#c79f78" stroke={INK} strokeWidth="5" />
          <path d="M 394 250 L 310 250 Q 334 495 314 740 L 394 740 Z" fill="#c79f78" stroke={INK} strokeWidth="5" />

          {/* Sofa in background */}
          <rect x="210" y="1080" width="660" height="190" rx="26" fill="#c6a982" stroke={INK} strokeWidth="6" />
          <rect x="190" y="1210" width="700" height="140" rx="22" fill="#d3b893" stroke={INK} strokeWidth="6" />
          <rect x="175" y="1165" width="78" height="195" rx="18" fill="#bfa17b" stroke={INK} strokeWidth="6" />
          <rect x="827" y="1165" width="78" height="195" rx="18" fill="#bfa17b" stroke={INK} strokeWidth="6" />
          {/* Couch legs */}
          <rect x="215" y="1350" width="24" height="45" fill="#5e412c" stroke={INK} strokeWidth="5" />
          <rect x="840" y="1350" width="24" height="45" fill="#5e412c" stroke={INK} strokeWidth="5" />

          {/* Shelf & books on right */}
          <rect x="760" y="885" width="270" height="26" rx="6" fill="#8b6343" stroke={INK} strokeWidth="5" />
          <rect x="790" y="805" width="28" height="80" rx="4" fill="#d97757" stroke={INK} strokeWidth="4" />
          <rect x="820" y="818" width="26" height="67" rx="4" fill="#4f8a8b" stroke={INK} strokeWidth="4" />
          <rect x="848" y="798" width="32" height="87" rx="4" fill="#e0b25b" stroke={INK} strokeWidth="4" />

          {/* Wall clock (flashback/living scenes) */}
          {showClock ? (
            <g transform="translate(865, 420)">
              <circle r="102" fill="#7d5940" stroke={INK} strokeWidth="6" />
              <circle r="84" fill="#faf3e3" stroke={INK} strokeWidth="5" />
              <line x1="0" y1="0" x2="0" y2="-48" stroke={INK} strokeWidth="7" strokeLinecap="round" />
              <line x1="0" y1="0" x2="38" y2="20" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <circle r="7" fill={INK} />
            </g>
          ) : (
            <g>
              <rect x="760" y="330" width="210" height="160" rx="8" fill="#efe4cf" stroke="#6f4f37" strokeWidth="14" />
              <path d="M 780 460 L 845 385 L 900 440 L 950 405 L 955 470 L 780 470 Z" fill="#8fa281" />
            </g>
          )}

          {/* Floor rug */}
          <ellipse cx="540" cy="1585" rx="410" ry="62" fill="#bda382" stroke={INK} strokeWidth="5" />

          {/* Foreground wooden tea table */}
          {showTableCups ? (
            <g>
              <rect x="110" y="1560" width="860" height="44" rx="10" fill="#a87c56" stroke={INK} strokeWidth="6" />
              <rect x="165" y="1604" width="34" height="220" fill="#7d573a" stroke={INK} strokeWidth="5" />
              <rect x="880" y="1604" width="34" height="220" fill="#7d573a" stroke={INK} strokeWidth="5" />
              {/* Left & right teacups */}
              <g transform="translate(320, 1525)">
                <rect x="-30" y="-20" width="60" height="50" rx="12" fill="#efe6d5" stroke={INK} strokeWidth="4.5" />
                <path d="M 30 -8 Q 48 -8 48 8 Q 48 22 30 22" fill="none" stroke={INK} strokeWidth="4.5" />
                <ellipse cx="0" cy="-20" rx="28" ry="8" fill="#6d4329" stroke={INK} strokeWidth="3.5" />
              </g>
              <g transform="translate(760, 1525)">
                <rect x="-30" y="-20" width="60" height="50" rx="12" fill="#efe6d5" stroke={INK} strokeWidth="4.5" />
                <path d="M 30 -8 Q 48 -8 48 8 Q 48 22 30 22" fill="none" stroke={INK} strokeWidth="4.5" />
                <ellipse cx="0" cy="-20" rx="28" ry="8" fill="#6d4329" stroke={INK} strokeWidth="3.5" />
              </g>
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
    );
  }

  if (variant === 'deskNight') {
    return (
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Night room wall */}
          <rect width="1080" height="1480" fill="#4e444b" />
          <rect y="1160" width="1080" height="320" fill="#3c3439" stroke={INK} strokeWidth="5" />
          <rect y="1480" width="1080" height="440" fill="#2e272b" stroke={INK} strokeWidth="5" />

          {/* Night starry moon window */}
          <rect x="260" y="210" width="560" height="450" rx="10" fill="#1b2d4b" stroke="#6d523c" strokeWidth="18" />
          <rect x="260" y="210" width="560" height="450" rx="10" fill="none" stroke={INK} strokeWidth="6" />
          {/* Moon */}
          <circle cx="670" cy="340" r="46" fill="#f7dd88" />
          <circle cx="690" cy="328" r="38" fill="#1b2d4b" />
          {/* Stars */}
          <circle cx="345" cy="290" r="4" fill="#fef3c7" />
          <circle cx="430" cy="260" r="3" fill="#fef3c7" />
          <circle cx="520" cy="315" r="4.5" fill="#fef3c7" />
          <circle cx="755" cy="275" r="3" fill="#fef3c7" />
          {/* Mountain silhouette */}
          <path d="M 269 651 L 395 495 L 520 595 L 650 475 L 811 651 Z" fill="#28426b" />
          {/* Window crossbars */}
          <line x1="540" y1="210" x2="540" y2="660" stroke="#6d523c" strokeWidth="12" />
          <line x1="260" y1="450" x2="820" y2="450" stroke="#6d523c" strokeWidth="12" />

          {/* Desk lamp left */}
          <path d="M 110 1160 L 140 1010 L 195 1030" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <polygon points="168,1010 242,1010 264,1066 150,1066" fill="#d99a4e" stroke={INK} strokeWidth="5" />
          <circle cx="206" cy="1120" r="140" fill="#fbbf24" opacity="0.11" />

          {/* Main study desk */}
          <rect x="80" y="1180" width="920" height="36" rx="8" fill="#8f6748" stroke={INK} strokeWidth="6" />
          <rect x="130" y="1216" width="38" height="264" fill="#6b4b34" stroke={INK} strokeWidth="5" />
          <rect x="912" y="1216" width="38" height="264" fill="#6b4b34" stroke={INK} strokeWidth="5" />

          {/* Glowing dual laptop/monitor on desk */}
          <rect x="650" y="1005" width="230" height="145" rx="12" fill="#263142" stroke={INK} strokeWidth="6" />
          <rect x="668" y="1022" width="194" height="110" rx="6" fill="#60a5fa" opacity={0.4 + screenPulse} />
          {/* Code bars on laptop screen */}
          <line x1="686" y1="1048" x2="770" y2="1048" stroke="#e0f2fe" strokeWidth="6" strokeLinecap="round" />
          <line x1="686" y1="1072" x2="825" y2="1072" stroke="#bae6fd" strokeWidth="6" strokeLinecap="round" />
          <line x1="686" y1="1096" x2="745" y2="1096" stroke="#7dd3fc" strokeWidth="6" strokeLinecap="round" />
          <rect x="745" y="1150" width="40" height="30" fill="#3b4252" stroke={INK} strokeWidth="5" />
          <rect x="705" y="1168" width="120" height="12" rx="4" fill="#475569" stroke={INK} strokeWidth="4" />

          {/* Soft screen halo */}
          <circle cx="765" cy="1080" r="210" fill="#38bdf8" opacity={screenPulse * 0.45} />

          {/* Seated chair silhouette behind Bima when eating noodles/coding */}
          {showChairInCenter ? (
            <g transform="translate(540, 1495)">
              <rect x="-110" y="-260" width="220" height="175" rx="22" fill="#6b4e38" stroke={INK} strokeWidth="6" />
              <rect x="-120" y="-95" width="240" height="32" rx="10" fill="#825f43" stroke={INK} strokeWidth="5" />
              <rect x="-16" y="-63" width="32" height="105" fill="#334155" stroke={INK} strokeWidth="5" />
              <line x1="-90" y1="42" x2="90" y2="42" stroke={INK} strokeWidth="10" strokeLinecap="round" />
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
    );
  }

  if (variant === 'bedroomNight') {
    return (
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Warm bedroom wall */}
          <rect width="1080" height="1480" fill="#776558" />
          <ellipse cx="420" cy="400" rx="460" ry="380" fill="#9a8370" opacity="0.45" />
          <rect y="1480" width="1080" height="440" fill="#524339" stroke={INK} strokeWidth="5" />

          {/* Minimalist framed painting on left wall */}
          <rect x="92" y="450" width="180" height="140" rx="6" fill="#ebe0cb" stroke="#573d2c" strokeWidth="12" />
          <path d="M 105 560 L 152 498 L 195 540 L 235 512 L 260 568 L 105 568 Z" fill="#7c9684" />

          {/* Moonlight bedroom window right */}
          <rect x="650" y="290" width="320" height="420" rx="8" fill="#213554" stroke="#5a402e" strokeWidth="16" />
          <circle cx="885" cy="375" r="32" fill="#f7dd88" />
          <circle cx="900" cy="366" r="26" fill="#213554" />
          <line x1="810" y1="290" x2="810" y2="710" stroke="#5a402e" strokeWidth="10" />
          <line x1="650" y1="500" x2="970" y2="500" stroke="#5a402e" strokeWidth="10" />
          <path d="M 650 290 L 724 290 Q 704 510 726 710 L 650 710 Z" fill="#71859d" stroke={INK} strokeWidth="5" />
          <path d="M 970 290 L 896 290 Q 916 510 894 710 L 970 710 Z" fill="#71859d" stroke={INK} strokeWidth="5" />

          {/* Study desk left */}
          <rect x="60" y="1210" width="460" height="32" rx="6" fill="#9c7351" stroke={INK} strokeWidth="5" />
          <rect x="95" y="1242" width="30" height="238" fill="#755339" stroke={INK} strokeWidth="5" />
          <rect x="455" y="1242" width="30" height="238" fill="#755339" stroke={INK} strokeWidth="5" />
          {/* Router blinking on desk */}
          <line x1="165" y1="1186" x2="158" y2="1152" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <line x1="205" y1="1186" x2="212" y2="1152" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <rect x="145" y="1184" width="80" height="26" rx="6" fill="#cbd5e1" stroke={INK} strokeWidth="4.5" />
          <circle cx="168" cy="1197" r="4" fill="#22c55e" />
          <circle cx="188" cy="1197" r="4" fill="#f59e0b" />

          {/* Bed on right */}
          <rect x="680" y="1205" width="360" height="195" rx="14" fill="#825f43" stroke={INK} strokeWidth="6" />
          <rect x="700" y="1265" width="340" height="145" rx="16" fill="#3f627d" stroke={INK} strokeWidth="6" />
          <rect x="860" y="1225" width="145" height="62" rx="18" fill="#eae0cf" stroke={INK} strokeWidth="5" />
        </svg>
      </AbsoluteFill>
    );
  }

  if (variant === 'streetDay') {
    return (
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Pale warm daytime sky */}
          <rect width="1080" height="1140" fill="#d9cab3" />
          {/* Rolling clouds */}
          <path d="M 80 340 Q 130 280 210 305 Q 275 245 360 300 Q 430 285 450 350 Z" fill="#efe4cf" />
          <path d="M 650 280 Q 710 220 790 250 Q 875 200 950 265 Q 1015 260 1020 320 Z" fill="#efe4cf" />

          {/* Left neighborhood house */}
          <polygon points="35,760 280,555 525,760" fill="#a25a3c" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <rect x="60" y="760" width="440" height="580" fill="#e6cfa9" stroke={INK} strokeWidth="6" />
          <rect x="135" y="965" width="128" height="375" rx="6" fill="#825638" stroke={INK} strokeWidth="6" />
          <circle cx="242" cy="1160" r="8" fill="#facc15" />
          <rect x="315" y="965" width="135" height="155" rx="6" fill="#7da0b5" stroke={INK} strokeWidth="6" />
          <line x1="382" y1="965" x2="382" y2="1120" stroke={INK} strokeWidth="5" />
          <line x1="315" y1="1042" x2="450" y2="1042" stroke={INK} strokeWidth="5" />

          {/* Right neighborhood house */}
          <polygon points="535,760 795,540 1055,760" fill="#8a4c32" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <rect x="565" y="760" width="465" height="580" fill="#dcc29b" stroke={INK} strokeWidth="6" />
          <rect x="645" y="965" width="145" height="155" rx="6" fill="#7da0b5" stroke={INK} strokeWidth="6" />
          <rect x="835" y="965" width="125" height="375" rx="6" fill="#825638" stroke={INK} strokeWidth="6" />

          {/* Sidewalk */}
          <rect y="1340" width="1080" height="170" fill="#b7aa97" stroke={INK} strokeWidth="6" />
          {/* Asphalt road */}
          <rect y="1510" width="1080" height="410" fill="#42444a" stroke={INK} strokeWidth="6" />
          <line x1="0" y1="1705" x2="1080" y2="1705" stroke="#e5dcc5" strokeWidth="10" strokeDasharray="72 52" opacity="0.65" />

          {/* Cartoon green tree */}
          <rect x="512" y="1095" width="38" height="250" fill="#6b4a33" stroke={INK} strokeWidth="5" />
          <ellipse cx="530" cy="980" rx="145" ry="155" fill="#6d8754" stroke={INK} strokeWidth="6" />
          <ellipse cx="475" cy="935" rx="75" ry="70" fill="#7e9b61" opacity="0.7" />

          {/* Optional Cartoon Scooter/Moped */}
          {showScooter ? (
            <g transform="translate(765, 1345)">
              {scooterSmoke ? (
                <g opacity="0.72">
                  <circle cx="-115" cy={-55 - smokeDrift} r="28" fill="#cbd5e1" stroke={INK} strokeWidth="4" />
                  <circle cx="-155" cy={-90 - smokeDrift * 1.2} r="36" fill="#94a3b8" stroke={INK} strokeWidth="4" />
                  <circle cx="-90" cy={-25 - smokeDrift * 0.6} r="20" fill="#e2e8f0" stroke={INK} strokeWidth="3.5" />
                </g>
              ) : null}
              {/* Rear & Front Tires */}
              <circle cx="-85" cy="115" r="46" fill="#2a2d34" stroke={INK} strokeWidth="6" />
              <circle cx="-85" cy="115" r="22" fill="#94a3b8" stroke={INK} strokeWidth="4" />
              <circle cx="95" cy="115" r="46" fill="#2a2d34" stroke={INK} strokeWidth="6" />
              <circle cx="95" cy="115" r="22" fill="#94a3b8" stroke={INK} strokeWidth="4" />
              {/* Scooter Body */}
              <path
                d="M -115 80 C -115 30 -70 20 15 24 L 40 72 L 95 76 C 110 24 90 -55 75 -85 L 98 -95 L 122 108 L -115 108 Z"
                fill="#c25038"
                stroke={INK}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              {/* Seat */}
              <rect x="-85" y="4" width="115" height="28" rx="14" fill="#463228" stroke={INK} strokeWidth="5" />
              {/* Headlight & Handlebar */}
              <circle cx="105" cy="-58" r="18" fill="#fef08a" stroke={INK} strokeWidth="5" />
              <line x1="65" y1="-98" x2="105" y2="-104" stroke={INK} strokeWidth="9" strokeLinecap="round" />
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
    );
  }

  if (variant === 'cafeDay') {
    return (
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Warm indie coffee shop interior */}
          <rect width="1080" height="1480" fill="#dfc4a1" />
          <rect y="1140" width="1080" height="340" fill="#9c724d" stroke={INK} strokeWidth="5" />
          <rect y="1480" width="1080" height="440" fill="#785337" stroke={INK} strokeWidth="5" />

          {/* Hanging pendant lights */}
          {[310, 770].map((lx) => (
            <g key={lx}>
              <line x1={lx} y1="0" x2={lx} y2="165" stroke={INK} strokeWidth="6" />
              <polygon points={`${lx - 48},210 ${lx + 48},210 ${lx + 24},160 ${lx - 24},160`} fill="#3b2c25" stroke={INK} strokeWidth="5" />
              <circle cx={lx} cy="290" r="145" fill="#fef3c7" opacity="0.2" />
            </g>
          ))}

          {/* Espresso bar chalkboard */}
          <rect x="330" y="340" width="420" height="260" rx="12" fill="#2c3e35" stroke="#6f4c35" strokeWidth="14" />
          <line x1="380" y1="415" x2="540" y2="415" stroke="#f5ebd6" strokeWidth="10" strokeLinecap="round" />
          <line x1="380" y1="465" x2="620" y2="465" stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
          <line x1="380" y1="510" x2="575" y2="510" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />

          {/* Espresso machine counter silhouettes on right */}
          <rect x="770" y="990" width="230" height="150" rx="12" fill="#475569" stroke={INK} strokeWidth="5" />
          <rect x="810" y="1025" width="150" height="60" rx="8" fill="#cbd5e1" stroke={INK} strokeWidth="4" />

          {/* Sunlit window left */}
          <rect x="48" y="360" width="220" height="440" rx="8" fill="#f7eed3" stroke="#6f4c35" strokeWidth="12" />
          <line x1="158" y1="360" x2="158" y2="800" stroke="#6f4c35" strokeWidth="8" />

          {/* Foreground wooden cafe table with iced coffee cups */}
          {showTableCups ? (
            <g>
              <rect x="135" y="1560" width="810" height="42" rx="10" fill="#a8764c" stroke={INK} strokeWidth="6" />
              <rect x="520" y="1602" width="40" height="220" fill="#4f3728" stroke={INK} strokeWidth="5" />
              <g transform="translate(340, 1525)">
                <polygon points="-24,-30 24,-30 18,32 -18,32" fill="#c7956d" stroke={INK} strokeWidth="4.5" />
                <ellipse cx="0" cy="-30" rx="26" ry="7" fill="#faf4e8" stroke={INK} strokeWidth="4" />
                <line x1="6" y1="-30" x2="16" y2="-62" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
              </g>
              <g transform="translate(740, 1525)">
                <rect x="-26" y="-14" width="52" height="44" rx="10" fill="#efe6d5" stroke={INK} strokeWidth="4.5" />
                <ellipse cx="0" cy="-14" rx="24" ry="7" fill="#6b4025" stroke={INK} strokeWidth="3.5" />
              </g>
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
    );
  }

  if (variant === 'banquetHall') {
    return (
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Warm champagne ballroom wall */}
          <rect width="1080" height="1480" fill="#e8d9c0" />
          <ellipse cx="540" cy="520" rx="540" ry="440" fill="#faf0dc" opacity="0.6" />
          <rect y="1140" width="1080" height="340" fill="#ceb898" stroke={INK} strokeWidth="5" />
          <rect y="1480" width="1080" height="440" fill="#9c7a5b" stroke={INK} strokeWidth="5" />
          {/* Crimson carpet strip */}
          <rect x="290" y="1480" width="500" height="440" fill="#9e3934" stroke={INK} strokeWidth="5" />

          {/* Floral Wedding/Gala Arch */}
          <path d="M 220 1140 L 220 600 C 220 390 860 390 860 600 L 860 1140" fill="#f6ecda" stroke="#c89d54" strokeWidth="22" />
          <path d="M 220 1140 L 220 600 C 220 390 860 390 860 600 L 860 1140" fill="none" stroke={INK} strokeWidth="6" />
          {/* Draped velvet curtains inside arch */}
          <path d="M 245 1140 L 245 620 C 310 700 330 900 315 1140 Z" fill="#dfc49e" stroke={INK} strokeWidth="4" />
          <path d="M 835 1140 L 835 620 C 770 700 750 900 765 1140 Z" fill="#dfc49e" stroke={INK} strokeWidth="4" />
          {/* Floral clusters at arch top */}
          {[320, 420, 540, 660, 760].map((cx, i) => (
            <circle key={cx} cx={cx} cy={i % 2 === 0 ? 450 : 420} r="34" fill={i % 2 === 0 ? '#e18276' : '#f4b97c'} stroke={INK} strokeWidth="4.5" />
          ))}

          {/* Festive String Lights positioned cleanly below HUD banner */}
          <path d="M 0 320 Q 270 375 540 335 Q 810 375 1080 320" fill="none" stroke={INK} strokeWidth="5" />
          {[120, 270, 420, 540, 660, 810, 960].map((bx, i) => (
            <circle key={bx} cx={bx} cy={342 + (i % 2) * 18} r="13" fill="#fef08a" stroke={INK} strokeWidth="4" />
          ))}
        </svg>
      </AbsoluteFill>
    );
  }

  if (variant === 'mertuaLiving') {
    return (
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Upscale traditional in-laws parlor */}
          <rect width="1080" height="1480" fill="#d5c6ac" />
          <ellipse cx="540" cy="480" rx="480" ry="380" fill="#f1e4cb" opacity="0.5" />
          {/* Rich carved teak dado paneling */}
          <rect y="1120" width="1080" height="360" fill="#7c5539" stroke={INK} strokeWidth="6" />
          <rect y="1480" width="1080" height="440" fill="#5e3e29" stroke={INK} strokeWidth="6" />

          {/* Tall mahogany Grandfather Clock left */}
          <rect x="75" y="420" width="175" height="720" rx="14" fill="#68432b" stroke={INK} strokeWidth="6" />
          <circle cx="162" cy="545" r="56" fill="#faf3e3" stroke={INK} strokeWidth="5" />
          <line x1="162" y1="545" x2="162" y2="512" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <line x1="162" y1="545" x2="188" y2="562" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <rect x="115" y="640" width="95" height="290" rx="8" fill="#462b1b" stroke={INK} strokeWidth="4" />
          <circle cx="162" cy="870" r="20" fill="#e5b84b" stroke={INK} strokeWidth="4" />

          {/* Framed heirloom photo center-right */}
          <rect x="715" y="340" width="240" height="185" rx="8" fill="#f5ecd8" stroke="#68432b" strokeWidth="16" />
          <circle cx="795" cy="425" r="28" fill="#94a3b8" stroke={INK} strokeWidth="4" />
          <circle cx="875" cy="425" r="28" fill="#cbd5e1" stroke={INK} strokeWidth="4" />

          {/* Plush emerald velvet sofa */}
          <rect x="300" y="1040" width="660" height="185" rx="28" fill="#3f5d47" stroke={INK} strokeWidth="6" />
          <rect x="280" y="1165" width="700" height="145" rx="24" fill="#4b6e54" stroke={INK} strokeWidth="6" />

          {/* Foreground ornate tea table */}
          {showTableCups ? (
            <g>
              <rect x="120" y="1560" width="840" height="44" rx="10" fill="#7c5539" stroke={INK} strokeWidth="6" />
              <g transform="translate(330, 1525)">
                <rect x="-30" y="-20" width="60" height="50" rx="12" fill="#faf4e8" stroke={INK} strokeWidth="4.5" />
                <ellipse cx="0" cy="-20" rx="28" ry="8" fill="#78350f" stroke={INK} strokeWidth="3.5" />
              </g>
              <g transform="translate(750, 1525)">
                <rect x="-30" y="-20" width="60" height="50" rx="12" fill="#faf4e8" stroke={INK} strokeWidth="4.5" />
                <ellipse cx="0" cy="-20" rx="28" ry="8" fill="#78350f" stroke={INK} strokeWidth="3.5" />
              </g>
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
    );
  }

  // Close-up clean softly simplified interior walls matching each room palette
  const palette =
    variant === 'closeupNight'
      ? { wall: '#4b4147', trim: '#382f35', window: '#1e3150', glow: '#60a5fa' }
      : variant === 'closeupBedroom'
      ? { wall: '#776558', trim: '#594a3f', window: '#243757', glow: '#fbbf24' }
      : variant === 'closeupStreet'
      ? { wall: '#d9cab3', trim: '#825638', window: '#7da0b5', glow: '#fffbeb' }
      : variant === 'closeupCafe'
      ? { wall: '#dfc4a1', trim: '#9c724d', window: '#f7eed3', glow: '#fef3c7' }
      : variant === 'closeupBanquet'
      ? { wall: '#e8d9c0', trim: '#ceb898', window: '#f6ecda', glow: '#fef08a' }
      : variant === 'closeupMertua'
      ? { wall: '#d5c6ac', trim: '#7c5539', window: '#f1e4cb', glow: '#faf2dc' }
      : { wall: '#d7c3a2', trim: '#b08b66', window: '#efe4c6', glow: '#faf2dc' };

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <rect width="1080" height="1920" fill={palette.wall} />
        <ellipse cx="540" cy="700" rx="520" ry="520" fill={palette.glow} opacity="0.16" />
        {/* Soft zoomed window edge left */}
        <rect x="-30" y="180" width="230" height="780" rx="10" fill={palette.window} stroke="#6d4e38" strokeWidth="18" />
        {/* Dado molding */}
        <rect y="1280" width="1080" height="640" fill={palette.trim} stroke={INK} strokeWidth="6" />
      </svg>
    </AbsoluteFill>
  );
};
