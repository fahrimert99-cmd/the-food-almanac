// Sahne 52 — kalbe yardımcı yiyeceklerle eşleştir.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "Sliced banana"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "whole grain toast")} capa={[1330, 420]} konum={[1590, 250]} metin="WHOLE GRAIN TOAST" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "oatmeal")} capa={[560, 400]} konum={[340, 250]} metin="OATMEAL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "apple slices")} capa={[1180, 680]} konum={[1060, 900]} metin="APPLE SLICES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "celery")} capa={[1580, 650]} konum={[1610, 900]} metin="CELERY" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Pair it")} metin="PAIR IT UP" x={960} y={150} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 420, top: 900, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="SLICED BANANA, NOT JELLY" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S52;
