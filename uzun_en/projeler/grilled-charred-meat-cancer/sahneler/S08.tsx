// Sahne 8 — süre ve pişme derecesi: bileşikler birikir (şematik, sayısız).
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBirik = K(1, "the more of these");
  const a = eout(ilerle(t, tBirik, 0.5));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        <Etiket t={t} bas={K(1, "longer")} capa={[450, 300]} konum={[250, 200]} metin="LONGER ON HEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "well done")} capa={[1420, 700]} konum={[1660, 930]} metin="MORE WELL DONE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Time")} metin="TIME MATTERS" x={1850} y={180} boyut={100} hiza="sag" renk={RENK.lacivert} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
        <text x={1420} y={285} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, fill: RENK.lacivert }}>COMPOUNDS BUILD UP</text>
        {[50, 100, 170].map((h, i) => {
          const p = eout(ilerle(t, tBirik + i * 0.35, 0.7));
          return <rect key={i} x={1270 + i * 110} y={480 - h * p} width={80} height={h * p} rx={8} fill={RENK.mercan} opacity={0.6 + i * 0.2} />;
        })}
        <line x1={1240} x2={1600} y1={482} y2={482} stroke={RENK.lacivert} strokeWidth={4} />
        <text x={1420} y={515} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
      </svg>
    </>
  );
};

export default S08;
