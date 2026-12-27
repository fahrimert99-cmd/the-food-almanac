// Sahne 30 — taze su ile şişe limonatalar; ilave şeker.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "Fresh juice")} capa={[640, 800]} konum={[320, 760]} metin="FRESH JUICE" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "bottled")} capa={[1280, 320]} konum={[1610, 280]} metin="BOTTLED" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "added sugar")} capa={[1450, 880]} konum={[1640, 720]} metin="ADDED SUGAR" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "far more")} satirlar={["FAR", "MORE"]} x={90} y={260} boyut={150} />
      <Not t={t} bas={K(0, "far more") + 0.4} metin="than the bottled lemonades tested" x={96} y={500} genislik={460} />
      <Not t={t} bas={K(0, "varied")} metin="Bottled: varied widely" x={1610} y={360} hiza="orta" genislik={420} renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S30;
