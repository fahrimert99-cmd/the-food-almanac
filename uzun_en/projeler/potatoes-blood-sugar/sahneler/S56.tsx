// Sahne 56 — kapanış özeti: çeyrek tabak, sade pişirme, iyi eşlikçiler.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 25, 1840])}>
        <Etiket t={t} bas={K(0, "a quarter")} capa={[640, 420]} konum={[260, 300]} metin="ABOUT ¼ PLATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "cook it simply")} capa={[760, 330]} konum={[620, 130]} metin="COOK IT SIMPLY" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "good company")} capa={[1000, 660]} konum={[1640, 820]} metin="FISH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "good company") + 0.2} capa={[560, 760]} konum={[260, 790]} metin="VEGETABLES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(1, "does not")} metin="NOT OFF" x={1660} y={520} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "off limits")} metin="LIMITS." x={1660} y={635} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S56;
