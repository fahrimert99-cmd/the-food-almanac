// Sahne 45 — 9 inçlik tabak: yarısı sebze, çeyrek protein, çeyrek patates.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const CX = 1550, CY = 620, R = 200;
// saat yönünde dilim (derece, 0 = tepe)
const dilim = (a: number, b: number) => {
  const p = (d: number) => `${CX + R * Math.sin((d * Math.PI) / 180)} ${CY - R * Math.cos((d * Math.PI) / 180)}`;
  return `M ${CX} ${CY} L ${p(a)} A ${R} ${R} 0 0 1 ${p(b)} Z`;
};

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const DILIMLER = [
    { a: 180, b: 360, renk: RENK.yesil, bas: K(2, "half"), metin: "½", x: CX - 100, y: CY },
    { a: 90, b: 180, renk: RENK.koyuYesil, bas: K(2, "a quarter with lean"), metin: "¼", x: CX + 85, y: CY + 85 },
    { a: 0, b: 90, renk: RENK.altin, bas: K(2, "a quarter with your"), metin: "¼", x: CX + 85, y: CY - 85 },
  ];
  const [sp, ap] = pop(t, K(2, "nine-inch"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <Etiket t={t} bas={K(2, "green beans")} capa={[330, 420]} konum={[280, 150]} metin="GREEN BEANS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "broccoli")} capa={[600, 310]} konum={[810, 150]} metin="BROCCOLI" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "lean")} capa={[640, 700]} konum={[480, 880]} metin="LEAN PROTEIN" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "your potato")} capa={[900, 470]} konum={[1100, 340]} metin="POTATO" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "American")} satirlar={s.meta.baslik?.satirlar ?? []} x={1550} y={170} boyut={100} hiza="orta" />
      <Not t={t} bas={K(1, "American")} metin="American Diabetes Association" x={1550} y={345} hiza="orta" genislik={600} boyut={30} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={ap} transform={`translate(${CX} ${CY}) scale(${sp}) translate(${-CX} ${-CY})`}>
          <circle cx={CX} cy={CY} r={R + 16} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={5} />
        </g>
        {DILIMLER.map((d, i) => {
          const [sc, al] = pop(t, d.bas, 0.5);
          return (
            <g key={i} opacity={al} transform={`translate(${CX} ${CY}) scale(${sc}) translate(${-CX} ${-CY})`}>
              <path d={dilim(d.a, d.b)} fill={d.renk} stroke="#FCF8EC" strokeWidth={6} />
              <text x={d.x} y={d.y + 22} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 62, fill: "#fff" }}>{d.metin}</text>
            </g>
          );
        })}
      </svg>
      <Not t={t} bas={K(2, "half") + 0.2} metin="half veg · quarter protein · quarter potato" x={1550} y={860} hiza="orta" genislik={680} boyut={28} />
    </>
  );
};

export default S45;
