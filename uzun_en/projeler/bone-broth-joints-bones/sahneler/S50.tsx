// Sahne 50: evde yapım güvenliği. Tencere ve buzdolabı etiketlenir; adımlar altta sırayla.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEv = K(0, "Making"), tSkim = K(1, "Skim"), tChill = K(1, "chill"), tDays = K(1, "three to four days"), tFrz = K(1, "freeze");
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <Etiket t={t} bas={tSkim} capa={[1360, 610]} konum={[1340, 440]} metin="SKIM THE POT" renk={RENK.altin} />
        <Etiket t={t} bas={tChill} capa={[560, 560]} konum={[880, 470]} metin="CHILL PROMPTLY" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tEv} metin="HOMEMADE?" x={1480} y={170} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1040, top: 815, width: 840, height: 140, borderRadius: 26, background: "#FCF8EC",
        border: `4px solid ${RENK.altin}`, boxShadow: "0 10px 26px rgba(48,40,34,0.18)", opacity: t >= tDays ? 1 : 0 }} />
      <Liste t={t} x={1075} y={828} aralik={60} boyut={34} isaret="onay" genislik={780}
        ogeler={[{ bas: tDays, metin: "Use within 3–4 days" }, { bas: tFrz, metin: "Or freeze it", renk: RENK.altin }]} />
    </AbsoluteFill>
  );
};

export default S50;
