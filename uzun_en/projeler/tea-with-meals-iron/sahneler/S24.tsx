// Sahne 24 — bölüm kartı: uzun dönem çalışmalar.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [1040, 390, 1720, 900] },
  { gorsel: "tam/26", kirp: [700, 300, 1700, 1050] },
  { gorsel: "tam/27", kirp: [640, 400, 1600, 1120] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${renk}`,
        borderRadius: 999, padding: "10px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>{metin}</div>
    );
  };
  const [sn, an] = pop(t, K(1, "not the same"), 0.45);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {hap(K(1, "single test meal"), "ONE TEST MEAL", RENK.mercan)}
        <div style={{ transform: `scale(${sn})`, opacity: an, fontFamily: INTER, fontWeight: 800, fontSize: 48, color: RENK.altin }}>≠</div>
        {hap(K(1, "months"), "MONTHS OF EATING", RENK.yesil)}
      </div>
    </>
  );
};

export default S24;
