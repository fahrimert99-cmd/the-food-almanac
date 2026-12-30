// Sahne 25 — elma: çürüğe yakın; domates: her yerinde (şematik).
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tElma = K(0, "apples"), tMesafe = K(0, "eight tenths"), tCurum = K(0, "rotten");
  const tDom = K(1, "tomatoes"), tYay = K(1, "worked"), tTum = K(1, "whole fruit");
  const pLeke = eout(ilerle(t, tElma + 0.2, 0.7));
  const pHalka = eout(ilerle(t, tMesafe, 0.8));
  const pYay = eout(ilerle(t, tYay, 1.4));
  const aI = eout(ilerle(t, tElma + 0.3, 0.5));
  const kutu = (bas: number, x: number, y: number, ust: string, alt: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: 560, opacity: al, transform: `scale(${sc})`, transformOrigin: "100% 50%",
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 26px", fontFamily: INTER, color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 4, color: renk }}>{ust}</div>
        <div style={{ fontWeight: 800, fontSize: 40, lineHeight: 1.2 }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="curuk25">
              <stop offset="0%" stopColor="#4A2A12" stopOpacity={0.95} />
              <stop offset="70%" stopColor="#6B401C" stopOpacity={0.85} />
              <stop offset="100%" stopColor="#6B401C" stopOpacity={0} />
            </radialGradient>
            <clipPath id="domates25"><ellipse cx={825} cy={605} rx={215} ry={212} /></clipPath>
          </defs>
          <ellipse cx={290} cy={640} rx={62} ry={54} fill="url(#curuk25)" opacity={pLeke} />
          <circle cx={290} cy={640} r={62 + 62 * pHalka} fill="none" stroke="#fff" strokeWidth={11} opacity={pHalka} />
          <circle cx={290} cy={640} r={62 + 62 * pHalka} fill="none" stroke={RENK.lacivert} strokeWidth={5} strokeDasharray="14 10" opacity={pHalka} />
          <g clipPath="url(#domates25)">
            <circle cx={825} cy={605} r={260 * pYay} fill="#6B401C" opacity={0.26 * pYay} />
            {Array.from({ length: 46 }, (_, i) => {
              const x = 620 + random(`x25-${i}`) * 410, y = 400 + random(`y25-${i}`) * 410;
              const d = Math.hypot(x - 825, y - 605) / 290;
              const a = eout(ilerle(t, tYay + d * 1.2, 0.3));
              return <circle key={i} cx={x} cy={y} r={8} fill="#5A3A14" stroke="#F6E3B0" strokeWidth={2} opacity={a} />;
            })}
          </g>
        </svg>
        <Etiket t={t} bas={tCurum - 0.1} capa={[290, 640]} konum={[250, 190]} metin="ROTTEN AREA" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={0.25} satirlar={["APPLE VS", "TOMATO"]} x={1860} y={210} boyut={104} hiza="sag" />
      {kutu(tMesafe, 1300, 460, "APPLE", "≈0.8 inch from the rot", RENK.koyuYesil)}
      {kutu(tTum - 0.1, 1300, 640, "TOMATO", "Through the whole fruit", RENK.mercan)}
      {t >= tDom && <Etiket t={t} bas={tDom} capa={[860, 430]} konum={[900, 190]} metin="TOMATO" renk={RENK.lacivert} />}
      <div style={{ position: "absolute", left: 420, top: 900, opacity: aI, fontFamily: INTER, fontWeight: 800, fontSize: 24,
        letterSpacing: 4, color: "#fff", background: RENK.lacivert, borderRadius: 999, padding: "6px 20px" }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S25;
