// Sahne 8 — DXA taraması.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "scan")} capa={[520, 220]} konum={[200, 150]} metin="SCANNER ARM" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "often")} capa={[520, 660]} konum={[230, 880]} metin="PADDED TABLE" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "DXA")} satirlar={["DXA SCAN"]} x={1250} y={230} boyut={130} renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "DXA") + 0.4} metin="measures bone mineral density" x={1256} y={330} genislik={600} />
      <Liste t={t} x={1256} y={500} boyut={40} aralik={100} genislik={600} isaret="onay" ogeler={[
        { bas: K(1, "low-dose"), metin: "Low-dose X-ray" },
        { bas: K(1, "hip"), metin: "Usually the hip" },
        { bas: K(1, "spine"), metin: "and spine" },
      ]} />
    </>
  );
};

export default S08;
