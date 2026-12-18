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
  const bimaBlink = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const omBlink = useCartoonSpeechState(timing, durationInFrames, false, 7);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="livingDay" />
      <CompareHudPill
        fakeLabel="Ngakunya"
        fakeValue="Magang servis Wi-Fi"
        realLabel="Aslinya"
        realValue="≈ Rp42 juta/bln"
      />
      <CartoonCharacter
        role="bima"
        x={330}
        y={1500}
        scale={1.18}
        expression="sweat"
        pose="holdRouter"
        isBlinking={bimaBlink.isBlinking}
        idleBobSeed={1}
      />
      <CartoonCharacter
        role="om"
        x={765}
        y={1500}
        scale={1.24}
        expression="smug"
        pose="pointLeft"
        isBlinking={omBlink.isBlinking}
        idleBobSeed={4}
      />
    </CartoonStage>
  );
};

const Scene02WorkCover: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.02} zoomTo={1.05}>
      <CartoonRoom variant="bedroomNight" />
      <CartoonSpeechBubble
        text={'"Cuma magang bantu kabel kantor kok..."'}
        top={185}
        left={160}
        right={160}
        tailSide="center"
      />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1515}
        scale={1.22}
        expression="calm"
        pose="holdRouter"
        isBlinking={bima.isBlinking}
        idleBobSeed={2}
      />
    </CartoonStage>
  );
};

const Scene03SecretPaycheck: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="deskNight" />
      <FloatingScreenCard
        header="Wise • Payout Masuk"
        badgeText="USD -> IDR"
        title="≈ Rp42.000.000"
        subtitle="US$ 2.800 • Senior Remote Backend Dev"
        headerBg="#1b4d47"
        accentTone="green"
        right={64}
        top={205}
        maxWidth={640}
      />
      <CartoonCharacter
        role="bima"
        x={270}
        y={1510}
        scale={1.18}
        expression="happy"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
        idleBobSeed={3}
      />
    </CartoonStage>
  );
};

const Scene04CousinsFlex: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const s1 = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const s2 = useCartoonSpeechState(timing, durationInFrames, false, 5);
  const s3 = useCartoonSpeechState(timing, durationInFrames, false, 11);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="livingDay" />
      <CartoonCharacter
        role="raka"
        x={230}
        y={1500}
        scale={1.08}
        expression="smug"
        pose="holdPhone"
        isBlinking={s1.isBlinking}
        idleBobSeed={2}
      />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1510}
        scale={1.08}
        expression="sweat"
        pose="idle"
        isBlinking={s2.isBlinking}
        idleBobSeed={6}
      />
      <CartoonCharacter
        role="sepupu"
        x={850}
        y={1500}
        scale={1.08}
        flipX
        expression="happy"
        pose="thumbsUp"
        isBlinking={s3.isBlinking}
        idleBobSeed={9}
      />
    </CartoonStage>
  );
};

const Scene05TwoYearsAgo: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const ibu = useCartoonSpeechState(timing, durationInFrames, false, 4);
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="livingDay" showClock showTableCups />
      <TimePillBanner text="Dua tahun lalu" />
      <CartoonCharacter
        role="ibu"
        x={340}
        y={1515}
        scale={1.16}
        expression="happy"
        pose="idle"
        isBlinking={ibu.isBlinking}
        idleBobSeed={1}
      />
      <CartoonCharacter
        role="bima"
        x={735}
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

const Scene06IbuAsks: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const ibu = useCartoonSpeechState(timing, durationInFrames, true, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupLiving" />
      <CartoonCharacter
        role="ibu"
        x={540}
        y={2120}
        scale={3.15}
        expression="calm"
        pose="pointRight"
        mouthVariant={ibu.mouthVariant}
        isBlinking={ibu.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene07BimaHonest: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupLiving" />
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

const Scene08IbuProud: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const ibu = useCartoonSpeechState(timing, durationInFrames, true, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.01} zoomTo={1.06}>
      <CartoonRoom variant="closeupLiving" />
      <CartoonCharacter
        role="ibu"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="waveUp"
        mouthVariant={ibu.mouthVariant}
        isBlinking={ibu.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene09GossipSpreads: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const ibu = useCartoonSpeechState(timing, durationInFrames, false, 3);
  const om = useCartoonSpeechState(timing, durationInFrames, false, 10);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="livingDay" showTableCups />
      <CartoonSpeechBubble
        text="Bima gajinya 20 juta sebulan!"
        top={230}
        left={110}
        maxWidth={640}
        tailSide="left"
      />
      <CartoonCharacter
        role="ibu"
        x={330}
        y={1515}
        scale={1.16}
        expression="happy"
        pose="pointRight"
        isBlinking={ibu.isBlinking}
      />
      <CartoonCharacter
        role="om"
        x={750}
        y={1515}
        scale={1.2}
        expression="smug"
        pose="idle"
        isBlinking={om.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene10GroupFlood: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="bedroomNight" />
      <FloatingScreenCard
        header="Grup Keluarga • Om Hendra"
        title="Bim, printer macet nih!"
        subtitle="Sekalian benerin Wi-Fi ruang tamu ya"
        headerBg="#1f4d41"
        accentTone="amber"
        left={84}
        top={135}
        maxWidth={912}
        delayFrames={6}
      />
      <FloatingScreenCard
        header="Grup Keluarga • Tante Sari"
        title="Bikinin web toko kue!"
        subtitle="Gratis buat keluarga sendiri kan?"
        headerBg="#6d3a55"
        accentTone="red"
        left={84}
        top={420}
        maxWidth={912}
        delayFrames={36}
      />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1520}
        scale={1.14}
        expression="sweat"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene11OmPrinter: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const om = useCartoonSpeechState(timing, durationInFrames, true, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupLiving" />
      <CartoonCharacter
        role="om"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="pointLeft"
        mouthVariant={om.mouthVariant}
        isBlinking={om.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene12TanteWebsite: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const tante = useCartoonSpeechState(timing, durationInFrames, true, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupLiving" />
      <CartoonCharacter
        role="tante"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="phoneCall"
        mouthVariant={tante.mouthVariant}
        isBlinking={tante.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene13RakaCalls: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="bedroomNight" />
      <FloatingScreenCard
        header="Panggilan Masuk • 22:48"
        title="Mas Raka Memanggil"
        badgeText="VIDEO"
        subtitle='"Bim, angkat bentar dong urusan penting!"'
        headerBg="#7f1d1d"
        accentTone="red"
        left={120}
        top={235}
        maxWidth={840}
      />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1515}
        scale={1.18}
        expression="worried"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene14RakaPitch: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const raka = useCartoonSpeechState(timing, durationInFrames, true, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupNight" />
      <CartoonCharacter
        role="raka"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="phoneCall"
        mouthVariant={raka.mouthVariant}
        isBlinking={raka.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene15BimaExplains: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 7);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="closeupBedroom" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="sweat"
        pose="phoneCall"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene16RakaAngry: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const raka = useCartoonSpeechState(timing, durationInFrames, true, 12);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.03} zoomTo={1.09}>
      <CartoonRoom variant="closeupNight" />
      <CartoonCharacter
        role="raka"
        x={540}
        y={2050}
        scale={3.15}
        expression="angryRed"
        pose="phoneCall"
        mouthVariant={raka.mouthVariant === 'closed' ? 'open' : raka.mouthVariant}
        isBlinking={false}
      />
    </CartoonStage>
  );
};

const Scene17BimaNoodles: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" showChairInCenter />
      <TimePillBanner text="Lembur • 02:15 WIB" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1495}
        scale={1.22}
        expression="tired"
        pose="eatBowl"
        seated
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene18ProdAlert: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" />
      <FloatingScreenCard
        header="Production Server • P1"
        badgeText="02:30"
        title="DEADLINE 06:00"
        subtitle="+ 9 Pesan Baru: Printer & Wi-Fi Om"
        headerBg="#991b1b"
        accentTone="red"
        right={60}
        top={205}
        maxWidth={635}
      />
      <CartoonCharacter
        role="bima"
        x={270}
        y={1515}
        scale={1.18}
        expression="tired"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene19BimaDecides: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.06}>
      <CartoonRoom variant="closeupBedroom" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2020}
        scale={3.0}
        expression="smug"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene20FakeDowngrade: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 11);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="streetDay" showScooter scooterSmoke />
      <CartoonSpeechBubble
        text={'"Sekarang cuma magang narik kabel, Om..."'}
        top={220}
        left={110}
        right={110}
        tailSide="left"
      />
      <CartoonCharacter
        role="bima"
        x={325}
        y={1510}
        scale={1.16}
        expression="worried"
        pose="holdRouter"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene21TellIbu: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="bedroomNight" />
      <CartoonSpeechBubble
        text={'"Aku pindah kerja bantu teknisi Wi-Fi, Bu. Gajinya 3,5 juta."'}
        top={215}
        left={125}
        right={125}
        tailSide="center"
      />
      <CartoonCharacter
        role="bima"
        x={540}
        y={1515}
        scale={1.2}
        expression="calm"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene22PeacefulLife: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" showChairInCenter />
      <TimePillBanner text="0 Pesan Servis Gratis • Damai" />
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

const Scene23FamilyGathering: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 3);
  const om = useCartoonSpeechState(timing, durationInFrames, false, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="livingDay" showTableCups />
      <CartoonCharacter
        role="bima"
        x={330}
        y={1515}
        scale={1.16}
        expression="calm"
        pose="idle"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="om"
        x={760}
        y={1515}
        scale={1.22}
        expression="smug"
        pose="pointLeft"
        isBlinking={om.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene24OmTeases: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const om = useCartoonSpeechState(timing, durationInFrames, true, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupLiving" />
      <CartoonCharacter
        role="om"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="pointLeft"
        mouthVariant={om.mouthVariant}
        isBlinking={om.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene25BimaPlaysAlong: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 7);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupLiving" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="fingersThree"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene26RakaLectures: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const raka = useCartoonSpeechState(timing, durationInFrames, true, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.06}>
      <CartoonRoom variant="closeupLiving" />
      <CartoonCharacter
        role="raka"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="pointLeft"
        mouthVariant={raka.mouthVariant}
        isBlinking={raka.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene27MidnightBalance: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="bedroomNight" />
      <FloatingScreenCard
        header="SALDO TABUNGAN REMOTE"
        badgeText="USD -> IDR"
        title="Rp348.900.000"
        subtitle="Wise + Stripe • Bebas Drama Keluarga"
        headerBg="#1b4d3e"
        accentTone="green"
        right={72}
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

const Scene28EndingPunchline: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 8);
  const miniRaka = useCartoonSpeechState(timing, durationInFrames, true, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="bedroomNight" />

      {/* Thought cloud containing mini furious lecturing cousin chest-up */}
      <CartoonThoughtBubble top={155} left={90} width={455} height={365}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <CartoonCharacter
            role="raka"
            x={228}
            y={490}
            scale={1.04}
            expression="angryRed"
            pose="phoneCall"
            hideLegs
            mouthVariant={miniRaka.mouthVariant === 'closed' ? 'wide' : miniRaka.mouthVariant}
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
            {'"Nggak stuck 3 juta terus!"'}
          </div>
        </div>
      </CartoonThoughtBubble>

      <FloatingScreenCard
        header="SALDO TABUNGAN"
        title="Rp348.900.000"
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
        scale={1.24}
        expression="happy"
        pose="thumbsUp"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

export const NGAKUNYA_MAGANG_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-work-cover': Scene02WorkCover,
  '03-secret-paycheck': Scene03SecretPaycheck,
  '04-cousins-flex': Scene04CousinsFlex,
  '05-two-years-ago': Scene05TwoYearsAgo,
  '06-ibu-asks': Scene06IbuAsks,
  '07-bima-honest': Scene07BimaHonest,
  '08-ibu-proud': Scene08IbuProud,
  '09-gossip-spreads': Scene09GossipSpreads,
  '10-group-flood': Scene10GroupFlood,
  '11-om-printer': Scene11OmPrinter,
  '12-tante-website': Scene12TanteWebsite,
  '13-raka-calls': Scene13RakaCalls,
  '14-raka-pitch': Scene14RakaPitch,
  '15-bima-explains': Scene15BimaExplains,
  '16-raka-angry': Scene16RakaAngry,
  '17-bima-noodles': Scene17BimaNoodles,
  '18-prod-alert': Scene18ProdAlert,
  '19-bima-decides': Scene19BimaDecides,
  '20-fake-downgrade': Scene20FakeDowngrade,
  '21-tell-ibu': Scene21TellIbu,
  '22-peaceful-life': Scene22PeacefulLife,
  '23-family-gathering': Scene23FamilyGathering,
  '24-om-teases': Scene24OmTeases,
  '25-bima-plays-along': Scene25BimaPlaysAlong,
  '26-raka-lectures': Scene26RakaLectures,
  '27-midnight-balance': Scene27MidnightBalance,
  '28-ending-punchline': Scene28EndingPunchline,
};
