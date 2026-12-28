// Sahne 50 — önce eczacıya sor: ilaç listesi ve ameliyat.
import React from "react";
import { AbsoluteFill, BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      {/* görsel sola kaydırılır, sağda liste */}
      <Kamera gorsel="tam/50" sinirla={false} pencere={kameraYolu(t, s.sure, [330, 0, 1920], [360, 16, 1860])}>
        <Etiket t={t} bas={K(0, "pharmacist")} capa={[1320, 770]} konum={[1300, 1000 - 110]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={720} opak={1} />
      <BaslikBlok t={t} bas={K(0, "Ask")} satirlar={["ASK YOUR", "PHARMACIST"]} x={1330} y={210} boyut={100} />
      <Liste t={t} x={1330} y={420} aralik={96} boyut={30} genislik={560} isaret="nokta" ogeler={[
        { bas: K(0, "blood pressure"), metin: "PRESSURE MEDICINE", renk: RENK.altin },
        { bas: K(0, "blood thinners"), metin: "THINNERS OR ASPIRIN", renk: RENK.altin },
        { bas: K(0, "opioid"), metin: "OPIOID PAIN MEDICINE", renk: RENK.altin },
        { bas: K(0, "anti diarrhea"), metin: "ANTI-DIARRHEA DRUGS", renk: RENK.altin },
        { bas: K(1, "surgery"), metin: "BEFORE SURGERY OR PROCEDURE", renk: RENK.mercan },
      ]} />
    </AbsoluteFill>
  );
};

export default S50;
