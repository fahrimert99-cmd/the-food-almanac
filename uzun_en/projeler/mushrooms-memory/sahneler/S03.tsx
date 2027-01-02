// Sahne 3 — sepet: ne alınır, ne kadar.
import React from "react";
import { BaslikBlok, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [80, 45, 1760])} />
      <Not t={t} bas={K(0, "By the end")} metin="BY THE END" x={280} y={310} hiza="orta" boyut={34} renk={RENK.altin} agirlik={800} genislik={600} />
      <VurguRozet t={t} bas={K(0, "what to buy")} vurgu="WHAT" not="to buy" x={280} y={380} genislik={380} boyut={112} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "how much")} vurgu="HOW MUCH" not="to eat" x={1670} y={380} genislik={400} boyut={82} />
    </>
  );
};

export default S03;
