// Sahne 30 — denemenin sınırları ve apo B
import React from "react";
import { BaslikBlok, INTER, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const son = s.cumleler[1].bas - 0.15;
  const tP = K(1, "larger");
  const aP = eout(ilerle(t, tP, 0.5));
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={1000} opak={0.98} />
      <BaslikBlok t={t} bas={0.25} bitis={son} satirlar={b.satirlar} x={1860} y={220} boyut={88} hiza="sag" />
      <Liste t={t} x={1210} y={450} boyut={38} aralik={96} genislik={660} isaret="nokta" ogeler={[
        { bas: K(0, "forties"), metin: "AVERAGE AGE: 40s", renk: RENK.altin, bitis: son },
        { bas: K(0, "lean cuts"), metin: "LEAN CUTS", renk: RENK.altin, bitis: son },
        { bas: K(0, "no processed"), metin: "NO PROCESSED MEAT", renk: RENK.altin, bitis: son },
        { bas: K(0, "weeks"), metin: "WEEKS, NOT YEARS", renk: RENK.mercan, bitis: son },
      ]} />
      <BaslikBlok t={t} bas={K(1, "extra")} satirlar={["EXTRA LDL: MOSTLY", "LARGER PARTICLES"]} x={1860} y={200} boyut={84} hiza="sag" />
      {aP > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aP }}>
          {Array.from({ length: 12 }, (_, i) => {
            const buyuk = i < 8;
            const [sc] = pop(t, tP + i * 0.07, 0.5);
            const x = 1270 + (i % 4) * 170 + (random(`x${i}`) - 0.5) * 30;
            const y = 420 + Math.floor(i / 4) * 85 + (random(`y${i}`) - 0.5) * 16 + Math.sin(t * 1.4 + i) * 5;
            return <circle key={i} cx={x} cy={y} r={(buyuk ? 34 : 18) * sc} fill={RENK.altin} stroke={RENK.lacivert} strokeWidth={4} />;
          })}
          <text x={1525} y={675} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 24, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
      <VurguRozet t={t} bas={K(1, "apo")} vurgu="APO B ↑" not="a marker of artery-clogging particles" x={1525} y={710} genislik={620} boyut={90} renk={RENK.mercan} />
    </>
  );
};
export default S30;
