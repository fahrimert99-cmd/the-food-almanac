// Sahne 24 — bölüm kartı: günlük toplam (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [110, 290, 1070, 1010] },
  { gorsel: "tam/26", kirp: [100, 120, 1100, 870] },
  { gorsel: "tam/27", kirp: [500, 200, 1460, 920] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${renk}`,
        borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5,
        color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
    );
  };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 22 }}>
        {hap(K(1, "After 60"), "AFTER 60", RENK.lacivert)}
        {hap(K(1, "target goes up"), "TARGET GOES UP ↑", RENK.yesil)}
      </div>
    </>
  );
};

export default S24;
