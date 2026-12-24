// Sahne 57 — greyfurt ve ilaç etkileşimi: solda greyfurt, sağda ilaç şişesi.
import React from "react";
import { Etiket, Hap, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const panel = eout(ilerle(t, K(0, "some medicines") - 0.1, 0.6));
  const [sc, al] = pop(t, K(1, "Ask your pharmacist"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [120, 68, 1780], [160, 90, 1700])}>
        <Etiket t={t} bas={K(0, "Grapefruit")} capa={[640, 400]} konum={[300, 300]} metin="GRAPEFRUIT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "medicines")} capa={[1205, 375]} konum={[1205, 215]} metin="SOME MEDICINES" renk={RENK.altin} />
      </Kamera>
      <Panel a={panel} genislik={560} />
      <Liste t={t} x={1390} y={330} boyut={36} aralik={96} isaret="nokta" genislik={490} ogeler={[
        { bas: K(0, "cholesterol"), metin: "CHOLESTEROL", renk: RENK.altin },
        { bas: K(0, "blood pressure"), metin: "BLOOD PRESSURE", renk: RENK.altin },
        { bas: K(0, "heart rhythm"), metin: "HEART RHYTHM", renk: RENK.altin },
      ]} />
      <div style={{ position: "absolute", left: 960, top: 905, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="ASK YOUR PHARMACIST" renk={RENK.yesil} boyut={38} />
      </div>
    </>
  );
};

export default S57;
