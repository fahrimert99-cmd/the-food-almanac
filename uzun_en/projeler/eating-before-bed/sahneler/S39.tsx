// Sahne 39 — küçük laboratuvar denemesi: uyku evrelerinde gerçek değişiklik yok; kanıt karışık.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// temsili beyin dalgası (veri değil)
const dalga = (son: number) =>
  Array.from({ length: Math.floor(son / 6) + 1 }, (_, i) => {
    const x = i * 6;
    return `${1000 + x},${560 + Math.sin(x / 17) * 30 * Math.sin(x / 97 + 1) + Math.sin(x / 41) * 18}`;
  }).join(" ");

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tD = K(0, "brain waves");
  const p = eout(ilerle(t, tD, 2.6));
  const a = eout(ilerle(t, tD, 0.4));
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(0, "laboratory")} capa={[430, 640]} konum={[700, 410]} metin="SMALL LAB TRIAL" renk={RENK.altin} />
        {/* görseldeki dikey kâğıt tonu basamağı (x≈993) eşitlenir */}
        <div style={{ position: "absolute", left: 993, top: 0, width: 927, height: 1080, mixBlendMode: "multiply",
          background: "linear-gradient(to right, rgb(251,251,248) 0, rgb(252,251,248) 30px, rgb(255,255,255) 320px)" }} />
      </Kamera>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
        <polyline points={dalga(820 * p)} fill="none" stroke={RENK.lacivert} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Not t={t} bas={tD} metin="BRAIN WAVES · ILLUSTRATIVE" x={1410} y={640} hiza="orta" boyut={26} renk={RENK.altin} agirlik={800} />
      <Not t={t} bas={K(0, "no real change")} metin="No real change in sleep stages" x={1410} y={710} genislik={760} hiza="orta" boyut={42} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "sleep")} satirlar={b.satirlar} x={1410} y={220} boyut={150} hiza="orta" adim={K(1, "mixed") - K(1, "sleep")} />
    </>
  );
};

export default S39;
