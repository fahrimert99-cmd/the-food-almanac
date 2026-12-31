// Sahne 57 — Kapanış kartı: "Evidence over hype" + uyarı; altta tek hap ("subscribe" ile gelir, "See you" ile veda yazısına döner).
import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/04", kirp: [560, 30, 1920, 1050] },
  { gorsel: "tam/56", kirp: [240, 100, 1480, 1030] },
  { gorsel: "tam/54", kirp: [0, 140, 1200, 1040] },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAbone = K(0, "subscribe"), tBilim = K(0, "food science"), tVeda = K(2, "See you");
  const [sc, a] = pop(t, tAbone - 0.05, 0.55);
  const halka = ilerle(t, tBilim, 1.0);
  const veda = eout(ilerle(t, tVeda - 0.05, 0.45));
  const yazi: React.CSSProperties = { gridArea: "1 / 1", justifySelf: "center" };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 796, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        {halka > 0 && halka < 1 && (
          <div style={{ position: "absolute", inset: 0, borderRadius: 999, border: `4px solid ${RENK.altin}`,
            transform: `scale(${1 + 0.16 * halka}, ${1 + 0.6 * halka})`, opacity: 1 - halka }} />
        )}
        <div style={{ display: "grid", background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "20px 44px",
          fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, whiteSpace: "nowrap",
          boxShadow: "0 10px 24px rgba(48,40,34,0.22)" }}>
          <span style={{ ...yazi, opacity: 1 - veda }}>SUBSCRIBE</span>
          <span style={{ ...yazi, opacity: veda }}>SEE YOU NEXT TIME</span>
        </div>
      </div>
    </>
  );
};

export default S57;
