import React from 'react';
import { SceneProps } from '../../../components/SceneShell';
import { FONTS } from '../../../theme/fonts';
import { CartoonCharacter } from '../CartoonCharacters';
import {
  CartoonSpeechBubble,
  CartoonThoughtBubble,
  CompareHudPill,
  FloatingScreenCard,
  TimePillBanner,
} from '../CartoonOverlays';
import { CartoonRoom } from '../CartoonRooms';
import { CartoonStage, useCartoonSpeechState } from '../CartoonStage';

const Scene01Hook: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const raka = useCartoonSpeechState(timing, durationInFrames, false, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="banquetHall" />
      <CompareHudPill
        fakeLabel="Penampilan"
        fakeValue="Kaos Oblong Rp50rb"
        realLabel="Sistem Event & Payment"
        realValue="Arsitektur Bima"
      />
      <CartoonCharacter
        role="bima"
        x={330}
        y={1505}
        scale={1.16}
        expression="calm"
        pose="idle"
        isBlinking={bima.isBlinking}
        idleBobSeed={1}
      />
      <CartoonCharacter
        role="raka"
        x={760}
        y={1505}
        scale={1.2}
        expression="smug"
        pose="pointLeft"
        isBlinking={raka.isBlinking}
        idleBobSeed={4}
      />
    </CartoonStage>
  );
};

const Scene02ScooterArrival: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="streetDay" showScooter />
      <TimePillBanner text="Parkiran Gedung Resepsi" />
      <CartoonCharacter
        role="bima"
        x={340}
        y={1510}
        scale={1.16}
        expression="happy"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene03WalkIn: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const s1 = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const s2 = useCartoonSpeechState(timing, durationInFrames, false, 5);
  const s3 = useCartoonSpeechState(timing, durationInFrames, false, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="banquetHall" />
      <CartoonCharacter
        role="bima"
        x={235}
        y={1510}
        scale={1.1}
        expression="happy"
        pose="thumbsUp"
        isBlinking={s1.isBlinking}
      />
      <CartoonCharacter
        role="sepupu"
        x={565}
        y={1505}
        scale={1.12}
        expression="smug"
        pose="pointLeft"
        isBlinking={s2.isBlinking}
      />
      <CartoonCharacter
        role="raka"
        x={855}
        y={1505}
        scale={1.14}
        expression="smug"
        pose="crossArms"
        isBlinking={s3.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene04RakaMocks: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const raka = useCartoonSpeechState(timing, durationInFrames, true, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupBanquet" />
      <CartoonCharacter
        role="raka"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="crossArms"
        mouthVariant={raka.mouthVariant}
        isBlinking={raka.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene05RenoTeases: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const sepupu = useCartoonSpeechState(timing, durationInFrames, true, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupBanquet" />
      <CartoonCharacter
        role="sepupu"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="pointLeft"
        mouthVariant={sepupu.mouthVariant}
        isBlinking={sepupu.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene06BimaHumble: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="closeupBanquet" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="scratchHead"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene07SystemTruth: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" />
      <FloatingScreenCard
        header="EVENT TICKET & PAYMENT API"
        badgeText="UPTIME 99.99%"
        title="Created by Bima"
        subtitle="Dipakai Sponsor Utama & 12.000+ Tamu"
        headerBg="#1b4d47"
        accentTone="green"
        right={64}
        top={205}
        maxWidth={630}
      />
      <CartoonCharacter
        role="bima"
        x={270}
        y={1510}
        scale={1.18}
        expression="happy"
        pose="holdLaptop"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene08CeoEnters: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const ceo = useCartoonSpeechState(timing, durationInFrames, false, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="banquetHall" />
      <TimePillBanner text="VIP Tamu Kehormatan Tiba" />
      <CartoonCharacter
        role="ceo"
        x={540}
        y={1510}
        scale={1.24}
        expression="happy"
        pose="waveBow"
        isBlinking={ceo.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene09SnobsFixTie: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const s1 = useCartoonSpeechState(timing, durationInFrames, false, 3);
  const s2 = useCartoonSpeechState(timing, durationInFrames, false, 7);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="banquetHall" />
      <CartoonSpeechBubble
        text={'"Benerin kerah! Pak Arya lewat!"'}
        top={200}
        left={160}
        right={160}
        tailSide="center"
      />
      <CartoonCharacter
        role="sepupu"
        x={340}
        y={1510}
        scale={1.18}
        expression="happy"
        pose="waveUp"
        isBlinking={s1.isBlinking}
      />
      <CartoonCharacter
        role="raka"
        x={740}
        y={1510}
        scale={1.2}
        expression="happy"
        pose="thumbsUp"
        isBlinking={s2.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene10CeoPasses: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const ceo = useCartoonSpeechState(timing, durationInFrames, false, 5);
  const raka = useCartoonSpeechState(timing, durationInFrames, false, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="banquetHall" />
      <CartoonCharacter
        role="bima"
        x={230}
        y={1510}
        scale={1.14}
        expression="happy"
        pose="idle"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="ceo"
        x={520}
        y={1510}
        scale={1.18}
        expression="happy"
        pose="waveBow"
        isBlinking={ceo.isBlinking}
      />
      <CartoonCharacter
        role="raka"
        x={850}
        y={1510}
        scale={1.12}
        expression="worried"
        pose="idle"
        isBlinking={raka.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene11CeoGreets: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const ceo = useCartoonSpeechState(timing, durationInFrames, true, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupBanquet" />
      <CartoonCharacter
        role="ceo"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="waveBow"
        mouthVariant={ceo.mouthVariant}
        isBlinking={ceo.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene12CeoOffer: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const ceo = useCartoonSpeechState(timing, durationInFrames, true, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupBanquet" />
      <CartoonCharacter
        role="ceo"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="pointRight"
        mouthVariant={ceo.mouthVariant}
        isBlinking={ceo.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene13RakaFrozen: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const s1 = useCartoonSpeechState(timing, durationInFrames, false, 2);
  const s2 = useCartoonSpeechState(timing, durationInFrames, false, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="banquetHall" />
      <CartoonSpeechBubble
        text={'"...Kaos oblong itu konsultan utamanya?!"'}
        top={205}
        left={125}
        right={125}
        tailSide="center"
      />
      <CartoonCharacter
        role="raka"
        x={345}
        y={1510}
        scale={1.16}
        expression="sweat"
        pose="idle"
        isBlinking={s1.isBlinking}
      />
      <CartoonCharacter
        role="sepupu"
        x={735}
        y={1510}
        scale={1.16}
        expression="worried"
        pose="idle"
        isBlinking={s2.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene14BimaReplies: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="closeupBanquet" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="thumbsUp"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene15HomeLater: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="bedroomNight" />
      <FloatingScreenCard
        header="KONTRAK TAHUNAN • ARYA CORP"
        badgeText="SIGNED"
        title="+ Rp85.000.000"
        subtitle="Retainer Infrastruktur Per Kuartal"
        headerBg="#1b4d3e"
        accentTone="green"
        right={64}
        top={205}
        maxWidth={635}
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

const Scene16BalanceUpdate: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" />
      <FloatingScreenCard
        header="SALDO TABUNGAN BIMA"
        badgeText="STEALTH"
        title="Rp392.400.000"
        subtitle="Kaos Oblong Rp50rb • Kerja Bicara"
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
        pose="holdCoffee"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene17Punchline: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 7);
  const miniRaka = useCartoonSpeechState(timing, durationInFrames, true, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="bedroomNight" />

      <CartoonThoughtBubble top={155} left={90} width={455} height={365}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <CartoonCharacter
            role="raka"
            x={228}
            y={490}
            scale={1.04}
            expression="sweat"
            pose="phoneCall"
            hideLegs
            mouthVariant={miniRaka.mouthVariant === 'closed' ? 'open' : miniRaka.mouthVariant}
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
              color: '#9a3412',
              backgroundColor: 'rgba(255,255,255,0.95)',
              border: '3px solid #241b16',
              borderRadius: 14,
              padding: '4px 10px',
              zIndex: 8,
            }}
          >
            {'"Bim, kok kenal Pak Arya?!"'}
          </div>
        </div>
      </CartoonThoughtBubble>

      <FloatingScreenCard
        header="SALDO TABUNGAN"
        title="Rp392.400.000"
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
        pose="holdCoffee"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

export const BIMA_KAOS_OBLONG_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-scooter-arrival': Scene02ScooterArrival,
  '03-walk-in': Scene03WalkIn,
  '04-raka-mocks': Scene04RakaMocks,
  '05-reno-teases': Scene05RenoTeases,
  '06-bima-humble': Scene06BimaHumble,
  '07-system-truth': Scene07SystemTruth,
  '08-ceo-enters': Scene08CeoEnters,
  '09-snobs-fix-tie': Scene09SnobsFixTie,
  '10-ceo-passes': Scene10CeoPasses,
  '11-ceo-greets': Scene11CeoGreets,
  '12-ceo-offer': Scene12CeoOffer,
  '13-raka-frozen': Scene13RakaFrozen,
  '14-bima-replies': Scene14BimaReplies,
  '15-home-later': Scene15HomeLater,
  '16-balance-update': Scene16BalanceUpdate,
  '17-punchline': Scene17Punchline,
};
