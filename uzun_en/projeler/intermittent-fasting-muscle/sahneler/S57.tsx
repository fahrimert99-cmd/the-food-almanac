// Sahne 57 — özet: küçük ve kısa çalışmalar, karışık kas sonuçları.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, x: number, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})` }}>
        <Hap metin={metin} renk={RENK.altin} boyut={34} />
      </div>
    );
  };
  const bitis = K(1, "Some") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(1, "muscle holding steady")} capa={[1262, 600]} konum={[1430, 190]} metin="MUSCLE HOLDS STEADY" renk={RENK.yesil} boyut={30} />
        <Etiket t={t} bas={K(1, "lean tissue falling")} capa={[1660, 650]} konum={[1630, 350]} metin="LEAN TISSUE FALLS" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(1, "body weight")} capa={[475, 560]} konum={[260, 700]} metin="BODY WEIGHT ↓" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fasting after 60") - 0.05} bitis={bitis} satirlar={["FASTING", "AFTER 60"]} x={1840} y={200} boyut={96} hiza="sag" />
      {t < bitis + 0.4 && (
        <div style={{ opacity: Math.max(0, Math.min(1, (bitis + 0.3 - t) / 0.3)) }}>
          {hap(K(0, "small"), "SMALL", 80, 190)}
          {hap(K(0, "short"), "SHORT", 80, 290)}
        </div>
      )}
    </>
  );
};

export default S57;
