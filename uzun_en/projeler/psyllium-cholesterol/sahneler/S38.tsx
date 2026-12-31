// Sahne 38 — uyarı: reçeteli ilacı bırakma/azaltma; birlikte kullanımı doktora sor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "prescription")} capa={[900, 420]} konum={[1500, 250]} metin="YOUR PRESCRIPTION" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "fiber")} capa={[1125, 620]} konum={[1600, 440]} metin="ADDED FIBER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "your doctor")} capa={[870, 770]} konum={[1420, 880]} metin="ASK YOUR DOCTOR" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "don't stop")} satirlar={["DON'T STOP", "OR CUT BACK"]} x={70} y={170} boyut={100}
        renkler={[RENK.mercan, RENK.lacivert]} />
      <Not t={t} bas={K(0, "because you added")} metin="because you added fiber" x={74} y={340} agirlik={800} />
    </>
  );
};

export default S38;
