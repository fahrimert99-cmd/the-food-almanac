// Sahne 49 — antibiyotik ile magnezyum arasındaki zaman aralığı.
import React from "react";
import { ANTON, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tZ = K(0, "should be taken");
  const aCizgi = eout(ilerle(t, tZ, 0.6));
  const tOnce = K(0, "two hours"), tSonra = K(0, "four to six"), tAsk = K(1, "Ask");
  const pOnce = eout(ilerle(t, tOnce, 0.7)), pSonra = eout(ilerle(t, tSonra, 0.7));
  const [sm, am] = pop(t, K(0, "magnesium"), 0.5);
  const [sa, aa] = pop(t, tAsk, 0.5);
  const uc = (x: number, yazi: string, ust: string, renk: string, bas: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 62, width: 420, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 68, lineHeight: 1.1, color: renk, whiteSpace: "nowrap" }}>{yazi}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert, letterSpacing: 2 }}>{ust}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        <Etiket t={t} bas={K(0, "antibiotics")} bitis={K(0, "tetracyclines") - 0.1} capa={[540, 560]} konum={[540, 250]} metin="ANTIBIOTICS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "tetracyclines")} bitis={tZ} capa={[465, 560]} konum={[360, 300]} metin="TETRACYCLINES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "fluoroquinolones")} bitis={tZ} capa={[615, 600]} konum={[760, 200]} metin="FLUOROQUINOLONES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "ciprofloxacin")} bitis={tZ} capa={[615, 690]} konum={[800, 880]} metin="CIPROFLOXACIN" renk={RENK.mercan} />
      </Kamera>
      {t >= tZ && (
        <>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={960 - 520 * aCizgi} x2={960 + 490 * aCizgi} y1={236} y2={236} stroke={RENK.murekkep} strokeWidth={4} opacity={0.5} />
            <line x1={960} x2={960 - 460 * pOnce} y1={236} y2={236} stroke={RENK.mercan} strokeWidth={12} strokeLinecap="round" opacity={pOnce} />
            <line x1={960} x2={960 + 430 * pSonra} y1={236} y2={236} stroke={RENK.koyuYesil} strokeWidth={12} strokeLinecap="round" opacity={pSonra} />
            <circle cx={500} cy={236} r={18} fill={RENK.mercan} opacity={pOnce} />
            <circle cx={1390} cy={236} r={18} fill={RENK.koyuYesil} opacity={pSonra} />
            <circle cx={960} cy={236} r={24} fill={RENK.altin} stroke={RENK.kagitAcik} strokeWidth={5} opacity={am} />
          </svg>
          {uc(500, "2+ HOURS", "ANTIBIOTIC BEFORE", RENK.mercan, tOnce)}
          {uc(1390, "4–6 HOURS", "OR ANTIBIOTIC AFTER", RENK.koyuYesil, tSonra)}
          <div style={{ position: "absolute", left: 960, top: 150, transform: `translate(-50%, 0) scale(${sm})`, opacity: am }}>
            <Hap metin="MAGNESIUM" renk={RENK.altin} />
          </div>
        </>
      )}
      <div style={{ position: "absolute", left: 960, top: 900, transform: `translate(-50%, -50%) scale(${sa})`, opacity: aa * sol(t, 1e9) }}>
        <Hap metin="ASK YOUR PHARMACIST" renk={RENK.yesil} boyut={40} />
      </div>
    </>
  );
};

export default S49;
