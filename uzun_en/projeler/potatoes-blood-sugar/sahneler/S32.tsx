// Sahne 32 — fasulye / ton balığı: protein; konservede sodyuma bak.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [120, 30, 1800], [40, 20, 1880])}>
        <Etiket t={t} bas={K(0, "Beans")} capa={[720, 560]} konum={[300, 500]} metin="BEANS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "tuna")} capa={[880, 640]} konum={[330, 920 - 40]} metin="TUNA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "canned foods")} capa={[1380, 600]} konum={[1700, 260 + 70]} metin="CHECK SODIUM" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "protein")} satirlar={["PROTEIN"]} x={60} y={170} boyut={112} renkler={[RENK.koyuYesil]} />
      <Liste t={t} x={70} y={240} boyut={34} isaret="onay" genislik={600} ogeler={[
        { bas: K(0, "less of that"), metin: "Less of that trade-off" },
      ]} />
      <Liste t={t} x={70} y={320} boyut={34} isaret="nokta" genislik={560} ogeler={[
        { bas: K(1, "watching salt"), metin: "Especially if watching salt", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S32;
