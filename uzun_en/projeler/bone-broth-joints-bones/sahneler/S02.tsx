// Sahne 2: iki tencere karşılaştırması.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(1, "rich café broth")} capa={[380, 590]} konum={[330, 300]} metin="ONE RICH CAFÉ BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "held its own")} capa={[650, 760]} konum={[640, 880]} metin="HELD ITS OWN vs SUPPLEMENT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "Others")} capa={[1530, 590]} konum={[1580, 300]} metin="OTHER BROTHS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "fell short")} capa={[1290, 760]} konum={[1280, 880]} metin="FELL SHORT" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={K(1, "held its own") + 0.3} ad="onay" x={490} y={170} />
      <Ikon t={t} bas={K(2, "fell short") + 0.2} ad="carpi" x={1450} y={170} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(0, "Collagen")} metin="COLLAGEN" x={960} y={140} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "another story")} metin="ANOTHER STORY" x={960} y={235} boyut={56} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S02;
