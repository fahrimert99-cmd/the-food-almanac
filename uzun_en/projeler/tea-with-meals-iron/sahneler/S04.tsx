// Sahne 4 — kanal adı ve iki demir türü.
import React from "react";
import { BaslikBlok, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ad = MARKA.ad.toUpperCase().split(" ");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "two kinds")} capa={[880, 650]} konum={[380, 800]} metin="IRON: KIND 1" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "of iron") + 0.3} capa={[1420, 620]} konum={[1650, 840]} metin="IRON: KIND 2" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "The Food")} satirlar={[ad.slice(0, 2).join(" "), ad.slice(2).join(" ")]} x={1860} y={140}
        boyut={96} hiza="sag" />
      <BaslikBlok t={t} bas={K(1, "two kinds")} satirlar={["TWO KINDS", "OF IRON"]} x={60} y={170} boyut={100} />
    </>
  );
};

// marka adı sağ üstte yazıldığı için filigran gizli
export const ayar = { filigran: false };

export default S04;
