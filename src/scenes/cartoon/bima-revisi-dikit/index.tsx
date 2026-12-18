import React from 'react';
import { SceneProps } from '../../../components/SceneShell';
import { FONTS } from '../../../theme/fonts';
import { CartoonCharacter } from '../CartoonCharacters';
import {
  CartoonThoughtBubble,
  CompareHudPill,
  FloatingScreenCard,
  TimePillBanner,
} from '../CartoonOverlays';
import { CartoonRoom } from '../CartoonRooms';
import { CartoonStage, useCartoonSpeechState } from '../CartoonStage';

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const klien = useCartoonSpeechState(timing, durationInFrames, false, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="cafeDay" />
      <CompareHudPill
        fakeLabel="Ditawar Klien Lokal"
        fakeValue="Rp1,5 jt Full App"
        realLabel="Rate Asli Bima"
        realValue="US$ 150 / jam"
      />
      <CartoonCharacter
        role="bima"
        x={330}
        y={1505}
        scale={1.16}
        expression="sweat"
        pose="holdLaptop"
        isBlinking={bima.isBlinking}
        idleBobSeed={1}
      />
      <CartoonCharacter
        role="klien"
        x={765}
        y={1505}
        scale={1.22}
        expression="smug"
        pose="pointLeft"
        isBlinking={klien.isBlinking}
        idleBobSeed={4}
      />
    </CartoonStage>
  );
};

const Scene02Meetup: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 2);
  const klien = useCartoonSpeechState(timing, durationInFrames, false, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="cafeDay" showTableCups />
      <TimePillBanner text="Kafe • Jam Makan Siang" />
      <CartoonCharacter
        role="klien"
        x={340}
        y={1515}
        scale={1.18}
        expression="happy"
        pose="holdPhone"
        isBlinking={klien.isBlinking}
        idleBobSeed={2}
      />
      <CartoonCharacter
        role="bima"
        x={740}
        y={1515}
        scale={1.16}
        expression="calm"
        pose="idle"
        isBlinking={bima.isBlinking}
        idleBobSeed={5}
      />
    </CartoonStage>
  );
};

const Scene03DoniPitch: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const klien = useCartoonSpeechState(timing, durationInFrames, true, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupCafe" />
      <CartoonCharacter
        role="klien"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="pointLeft"
        mouthVariant={klien.mouthVariant}
        isBlinking={klien.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene04DoniBudget: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const klien = useCartoonSpeechState(timing, durationInFrames, true, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupCafe" />
      <CartoonCharacter
        role="klien"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="holdPhone"
        mouthVariant={klien.mouthVariant}
        isBlinking={klien.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene05BimaExplains: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="closeupCafe" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="sweat"
        pose="fingersThree"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene06DoniAngry: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const klien = useCartoonSpeechState(timing, durationInFrames, true, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.03} zoomTo={1.09}>
      <CartoonRoom variant="closeupCafe" />
      <CartoonCharacter
        role="klien"
        x={540}
        y={2120}
        scale={3.15}
        expression="angryRed"
        pose="pointLeft"
        mouthVariant={klien.mouthVariant === 'closed' ? 'open' : klien.mouthVariant}
        isBlinking={false}
      />
    </CartoonStage>
  );
};

const Scene07StreetLeave: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 7);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="streetDay" showScooter />
      <CartoonCharacter
        role="bima"
        x={340}
        y={1510}
        scale={1.16}
        expression="calm"
        pose="holdLaptop"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene08DoniText: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="bedroomNight" />
      <FloatingScreenCard
        header="Chat • Pak Doni"
        title="Sudah dapat yg Rp500rb!"
        subtitle='"Katanya besok jadi, nggak usah mahal-mahal."'
        headerBg="#6b4423"
        accentTone="amber"
        left={90}
        top={205}
        maxWidth={900}
      />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1515}
        scale={1.18}
        expression="calm"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene09MidnightPing: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" />
      <TimePillBanner text="23:14 WIB • Slack Ping!" />
      <CartoonCharacter
        role="bima"
        x={320}
        y={1510}
        scale={1.18}
        expression="happy"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene10GlobalOffer: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="deskNight" />
      <FloatingScreenCard
        header="FINTECH SG • URGENT"
        badgeText="CONTRACT"
        title="US$ 150 / jam"
        subtitle="Perbaiki Webhook Payment Gateway Production"
        headerBg="#1b4d3e"
        accentTone="green"
        right={64}
        top={205}
        maxWidth={630}
      />
      <CartoonCharacter
        role="bima"
        x={270}
        y={1515}
        scale={1.18}
        expression="happy"
        pose="thumbsUp"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene11BimaFixes: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" showChairInCenter />
      <TimePillBanner text="30 Menit • Bug Solved!" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1495}
        scale={1.22}
        expression="happy"
        pose="eatBowl"
        seated
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene12UsdPayout: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" />
      <FloatingScreenCard
        header="WISE TRANSFER MASUK"
        badgeText="VERIFIED"
        title="+ Rp7.200.000"
        subtitle="Retainer 3 Jam • Singapura Startup"
        headerBg="#1b4d3e"
        accentTone="green"
        right={64}
        top={205}
        maxWidth={630}
      />
      <CartoonCharacter
        role="bima"
        x={270}
        y={1515}
        scale={1.18}
        expression="happy"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene13ThreeDaysLater: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 11);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="bedroomNight" />
      <FloatingScreenCard
        header="12 Panggilan Tak Terjawab"
        title="Pak Doni Memanggil!"
        badgeText="DARURAT"
        subtitle='"Tolong angkat Bim, web promo mati total!"'
        headerBg="#991b1b"
        accentTone="red"
        left={100}
        top={215}
        maxWidth={880}
      />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1515}
        scale={1.18}
        expression="calm"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene14DoniPanics: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const klien = useCartoonSpeechState(timing, durationInFrames, true, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupCafe" />
      <CartoonCharacter
        role="klien"
        x={540}
        y={2120}
        scale={3.15}
        expression="sweat"
        pose="phoneCall"
        mouthVariant={klien.mouthVariant}
        isBlinking={klien.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene15DoniAsksCheap: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const klien = useCartoonSpeechState(timing, durationInFrames, true, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupCafe" />
      <CartoonCharacter
        role="klien"
        x={540}
        y={2120}
        scale={3.15}
        expression="worried"
        pose="waveUp"
        mouthVariant={klien.mouthVariant}
        isBlinking={klien.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene16BimaDeclines: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupBedroom" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="holdCoffee"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene17Punchline: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 7);
  const miniKlien = useCartoonSpeechState(timing, durationInFrames, true, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="bedroomNight" />

      <CartoonThoughtBubble top={155} left={90} width={455} height={365}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <CartoonCharacter
            role="klien"
            x={228}
            y={490}
            scale={1.04}
            expression="angryRed"
            pose="phoneCall"
            hideLegs
            mouthVariant={miniKlien.mouthVariant === 'closed' ? 'wide' : miniKlien.mouthVariant}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 24,
              left: 56,
              right: 56,
              textAlign: 'center',
              fontFamily: FONTS.sans,
              fontSize: 21,
              fontWeight: 800,
              color: '#991b1b',
              backgroundColor: 'rgba(255,255,255,0.95)',
              border: '3px solid #241b16',
              borderRadius: 14,
              padding: '4px 10px',
              zIndex: 8,
            }}
          >
            {'"Developer sok jual mahal!"'}
          </div>
        </div>
      </CartoonThoughtBubble>

      <FloatingScreenCard
        header="SALDO TABUNGAN"
        title="Rp356.100.000"
        headerBg="#1b4d3e"
        accentTone="green"
        right={56}
        top={185}
        maxWidth={430}
      />

      <CartoonCharacter
        role="bima"
        x={585}
        y={1520}
        scale={1.22}
        expression="happy"
        pose="thumbsUp"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

export const BIMA_REVISI_DIKIT_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-meetup': Scene02Meetup,
  '03-doni-pitch': Scene03DoniPitch,
  '04-doni-budget': Scene04DoniBudget,
  '05-bima-explains': Scene05BimaExplains,
  '06-doni-angry': Scene06DoniAngry,
  '07-street-leave': Scene07StreetLeave,
  '08-doni-text': Scene08DoniText,
  '09-midnight-ping': Scene09MidnightPing,
  '10-global-offer': Scene10GlobalOffer,
  '11-bima-fixes': Scene11BimaFixes,
  '12-usd-payout': Scene12UsdPayout,
  '13-three-days-later': Scene13ThreeDaysLater,
  '14-doni-panics': Scene14DoniPanics,
  '15-doni-asks-cheap': Scene15DoniAsksCheap,
  '16-bima-declines': Scene16BimaDeclines,
  '17-punchline': Scene17Punchline,
};
