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
  const mertua = useCartoonSpeechState(timing, durationInFrames, false, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="mertuaLiving" />
      <CompareHudPill
        fakeLabel="Kelihatan"
        fakeValue="Kaus Oblong di Kamar"
        realLabel="Tabungan Rumah"
        realValue="≈ Rp465 jt Cash Siap"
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
        role="mertua"
        x={760}
        y={1505}
        scale={1.22}
        expression="smug"
        pose="crossArms"
        isBlinking={mertua.isBlinking}
        idleBobSeed={4}
      />
    </CartoonStage>
  );
};

const Scene02VisitHouse: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 2);
  const pacar = useCartoonSpeechState(timing, durationInFrames, false, 7);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="streetDay" showScooter />
      <CartoonCharacter
        role="bima"
        x={270}
        y={1510}
        scale={1.14}
        expression="happy"
        pose="idle"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="pacar"
        x={495}
        y={1510}
        scale={1.14}
        expression="happy"
        pose="waveUp"
        isBlinking={pacar.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene03ParlorSit: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const pacar = useCartoonSpeechState(timing, durationInFrames, false, 4);
  const mertua = useCartoonSpeechState(timing, durationInFrames, false, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="mertuaLiving" showTableCups />
      <TimePillBanner text="Ruang Tamu Om Budi" />
      <CartoonCharacter
        role="bima"
        x={230}
        y={1515}
        scale={1.1}
        expression="calm"
        pose="idle"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="pacar"
        x={495}
        y={1515}
        scale={1.1}
        expression="worried"
        pose="idle"
        isBlinking={pacar.isBlinking}
      />
      <CartoonCharacter
        role="mertua"
        x={830}
        y={1515}
        scale={1.18}
        expression="smug"
        pose="crossArms"
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene04MertuaGrills: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const mertua = useCartoonSpeechState(timing, durationInFrames, true, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="mertua"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="crossArms"
        mouthVariant={mertua.mouthVariant}
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene05MertuaCompares: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const mertua = useCartoonSpeechState(timing, durationInFrames, true, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="mertua"
        x={540}
        y={2120}
        scale={3.15}
        expression="smug"
        pose="pointLeft"
        mouthVariant={mertua.mouthVariant}
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene06SalsaDefends: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const pacar = useCartoonSpeechState(timing, durationInFrames, true, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="pacar"
        x={540}
        y={2120}
        scale={3.15}
        expression="worried"
        pose="waveUp"
        mouthVariant={pacar.mouthVariant}
        isBlinking={pacar.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene07BimaHumble: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 2);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="calm"
        pose="scratchHead"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene08MertuaScoffs: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 4);
  const mertua = useCartoonSpeechState(timing, durationInFrames, false, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="mertuaLiving" showTableCups />
      <CartoonSpeechBubble
        text={'"Alasan aja kerja luar negeri..."'}
        top={205}
        left={125}
        right={125}
        tailSide="right"
      />
      <CartoonCharacter
        role="bima"
        x={330}
        y={1515}
        scale={1.16}
        expression="sweat"
        pose="idle"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="mertua"
        x={760}
        y={1515}
        scale={1.2}
        expression="smug"
        pose="crossArms"
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene09PhoneRings: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const mertua = useCartoonSpeechState(timing, durationInFrames, false, 3);
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 9);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="mertuaLiving" />
      <FloatingScreenCard
        header="SUPPLIER GUDANG • URGENT"
        title="Pelunasan Rp35 Juta"
        badgeText="HARI INI"
        subtitle='"Barang tertahan kalau tidak transfer sore ini, Pak!"'
        headerBg="#991b1b"
        accentTone="red"
        left={90}
        top={205}
        maxWidth={900}
      />
      <CartoonCharacter
        role="bima"
        x={330}
        y={1515}
        scale={1.14}
        expression="calm"
        pose="idle"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="mertua"
        x={755}
        y={1515}
        scale={1.2}
        expression="worried"
        pose="phoneCall"
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene10BankLimit: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 1);
  const pacar = useCartoonSpeechState(timing, durationInFrames, false, 5);
  const mertua = useCartoonSpeechState(timing, durationInFrames, false, 11);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="mertuaLiving" />
      <TimePillBanner text="Manajer Bank Tak Angkat Telpon" />
      <CartoonCharacter
        role="bima"
        x={235}
        y={1515}
        scale={1.12}
        expression="calm"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="pacar"
        x={520}
        y={1515}
        scale={1.12}
        expression="worried"
        pose="idle"
        isBlinking={pacar.isBlinking}
      />
      <CartoonCharacter
        role="mertua"
        x={835}
        y={1515}
        scale={1.18}
        expression="sweat"
        pose="holdPhone"
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene11BimaTransfers: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, true, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="bima"
        x={540}
        y={2120}
        scale={3.15}
        expression="calm"
        pose="holdPhone"
        mouthVariant={bima.mouthVariant}
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene12InstantProof: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 2);
  const mertua = useCartoonSpeechState(timing, durationInFrames, false, 8);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.03}>
      <CartoonRoom variant="mertuaLiving" />
      <FloatingScreenCard
        header="TRANSFER BERHASIL • INSTAN"
        badgeText="LUNAS"
        title="Rp35.000.000"
        subtitle="Sisa Saldo Bima: Rp465.000.000 (DP Rumah)"
        headerBg="#1b4d3e"
        accentTone="green"
        left={90}
        top={195}
        maxWidth={900}
      />
      <CartoonCharacter
        role="bima"
        x={330}
        y={1515}
        scale={1.16}
        expression="happy"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
      <CartoonCharacter
        role="mertua"
        x={760}
        y={1515}
        scale={1.2}
        expression="sweat"
        pose="idle"
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene13MertuaShock: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const mertua = useCartoonSpeechState(timing, durationInFrames, false, 6);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.02} zoomTo={1.08}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="mertua"
        x={540}
        y={2120}
        scale={3.15}
        expression="sweat"
        pose="idle"
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene14MertuaTurnsSweet: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const mertua = useCartoonSpeechState(timing, durationInFrames, true, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="mertua"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="waveBow"
        mouthVariant={mertua.mouthVariant}
        isBlinking={mertua.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene15SalsaLaughs: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const pacar = useCartoonSpeechState(timing, durationInFrames, true, 3);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.05}>
      <CartoonRoom variant="closeupMertua" />
      <CartoonCharacter
        role="pacar"
        x={540}
        y={2120}
        scale={3.15}
        expression="happy"
        pose="thumbsUp"
        mouthVariant={pacar.mouthVariant}
        isBlinking={pacar.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene16OmHendraCameo: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 7);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="bedroomNight" />
      <FloatingScreenCard
        header="Grup Keluarga • Om Hendra"
        title="Bim, Wi-Fi Om putus lagi!"
        subtitle="Sementara Om Budi sibuk memuji calon menantunya"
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
        expression="happy"
        pose="holdPhone"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene17CozyDesk: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 4);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames}>
      <CartoonRoom variant="deskNight" />
      <FloatingScreenCard
        header="SALDO TABUNGAN BIMA"
        badgeText="STEALTH"
        title="Rp465.000.000"
        subtitle="Calon Mertua Luluh • Tetap Kaus Oblong"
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
        pose="holdCoffee"
        isBlinking={bima.isBlinking}
      />
    </CartoonStage>
  );
};

const Scene18Punchline: React.FC<SceneProps> = ({ spec, timing, durationInFrames }) => {
  const bima = useCartoonSpeechState(timing, durationInFrames, false, 8);
  const miniMertua = useCartoonSpeechState(timing, durationInFrames, true, 5);

  return (
    <CartoonStage spec={spec} timing={timing} durationInFrames={durationInFrames} zoomFrom={1.0} zoomTo={1.04}>
      <CartoonRoom variant="bedroomNight" />

      <CartoonThoughtBubble top={155} left={90} width={455} height={365}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <CartoonCharacter
            role="mertua"
            x={228}
            y={490}
            scale={1.04}
            expression="happy"
            pose="waveBow"
            hideLegs
            mouthVariant={miniMertua.mouthVariant === 'closed' ? 'open' : miniMertua.mouthVariant}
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
              color: '#166534',
              backgroundColor: 'rgba(255,255,255,0.95)',
              border: '3px solid #241b16',
              borderRadius: 14,
              padding: '4px 10px',
              zIndex: 8,
            }}
          >
            {'"Ayo tambah tehnya Mas Bima!"'}
          </div>
        </div>
      </CartoonThoughtBubble>

      <FloatingScreenCard
        header="SALDO TABUNGAN"
        title="Rp465.000.000"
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

export const BIMA_CALON_MERTUA_SCENES: Record<string, React.FC<SceneProps>> = {
  '01-hook': Scene01Hook,
  '02-visit-house': Scene02VisitHouse,
  '03-parlor-sit': Scene03ParlorSit,
  '04-mertua-grills': Scene04MertuaGrills,
  '05-mertua-compares': Scene05MertuaCompares,
  '06-salsa-defends': Scene06SalsaDefends,
  '07-bima-humble': Scene07BimaHumble,
  '08-mertua-scoffs': Scene08MertuaScoffs,
  '09-phone-rings': Scene09PhoneRings,
  '10-bank-limit': Scene10BankLimit,
  '11-bima-transfers': Scene11BimaTransfers,
  '12-instant-proof': Scene12InstantProof,
  '13-mertua-shock': Scene13MertuaShock,
  '14-mertua-turns-sweet': Scene14MertuaTurnsSweet,
  '15-salsa-laughs': Scene15SalsaLaughs,
  '16-om-hendra-cameo': Scene16OmHendraCameo,
  '17-cozy-desk': Scene17CozyDesk,
  '18-punchline': Scene18Punchline,
};
