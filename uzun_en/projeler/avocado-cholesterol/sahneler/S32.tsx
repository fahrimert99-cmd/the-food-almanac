// Sahne 32 — takas neden önemli: aynı anda iki değişiklik.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t3 = K(2, "So an avocado");
  const kart = (bas: number, ust: string, alt: string, altBas: number, renk: string, y: number) => {
    const p = eout(ilerle(t, bas, 0.5)), q = eout(ilerle(t, altBas, 0.4));
    return (
      <div style={{ position: "absolute", left: 1130, top: y, width: 710, height: 180, opacity: p * sol(t, t3), boxSizing: "border-box",
        transform: `translateX(${(1 - p) * 50}px)`, background: RENK.kagitAcik, borderLeft: `16px solid ${renk}`, borderRadius: 20,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", padding: "24px 32px", fontFamily: INTER, fontWeight: 800 }}>
        <div style={{ fontSize: 40, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontSize: 46, color: renk, opacity: q, marginTop: 8 }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1820])}>
        {/* kolun düz kesilen ucunu kâğıda eritir */}
        <div style={{ position: "absolute", left: 820, top: 0, width: 240, height: 330,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 64%, ${kagit(1)} 85%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "Saturated fat")} capa={[380, 640]} konum={[250, 330]} metin="BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "unsaturated")} capa={[760, 560]} konum={[950, 430]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.1} bitis={K(1, "Saturated")} satirlar={["WHY WOULD", "THE SWAP MATTER?"]} x={1150} y={440} boyut={84} />
      {kart(K(1, "Saturated fat"), "Saturated fat", "tends to raise LDL", K(1, "raise LDL"), RENK.mercan, 320)}
      {kart(K(1, "unsaturated"), "Unsaturated fat in its place", "tends to help", K(1, "tends to help"), RENK.yesil, 540)}
      <BaslikBlok t={t} bas={t3} satirlar={["TWO CHANGES", "AT ONCE"]} x={1150} y={300} boyut={104} />
      <Liste t={t} x={1150} y={560} aralik={110} boyut={42} genislik={720} ogeler={[
        { bas: K(2, "pushes butter"), metin: "Butter leaves the plate", renk: RENK.mercan },
        { bas: K(2, "two things"), metin: "Avocado takes its place", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S32;
