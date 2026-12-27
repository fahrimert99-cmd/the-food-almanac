// Sahne 57 — Kapanış kartı: videodan üç görsel; altta abone ol öğesi, sonda "see you" notuna döner.
import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

// kusursuz 4:3 kırpımlar [x1, y1, x2, y2]: iki tuzluk, limon ve otlar, tuzluk + kalp
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/01", kirp: [0, 100, 1140, 955] },
  { gorsel: "tam/50", kirp: [40, 110, 1200, 980] },
  { gorsel: "tam/53", kirp: [320, 80, 1640, 1070] },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAbone = K(0, "subscribe"), tBilim = K(0, "food science"), tSakin = K(0, "explained"), tGorusuruz = K(2, "See you");
  const [sc, a] = pop(t, tAbone - 0.05, 0.55);
  const halka = ilerle(t, tAbone + 0.15, 1.0);
  const aB = eout(ilerle(t, tBilim - 0.1, 0.5)), aS = eout(ilerle(t, tSakin - 0.1, 0.5));
  const son = eout(ilerle(t, tGorusuruz - 0.05, 0.5));
  const yazi: React.CSSProperties = { fontFamily: INTER, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 794, display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ position: "relative", opacity: a, transform: `scale(${sc})` }}>
          {halka > 0 && halka < 1 && (
            <div style={{ position: "absolute", inset: 0, borderRadius: 999, border: `4px solid ${RENK.altin}`,
              transform: `scale(${1 + 0.2 * halka}, ${1 + 0.55 * halka})`, opacity: 1 - halka }} />
          )}
          <div style={{ background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "20px 38px", fontFamily: INTER,
            fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>SUBSCRIBE</div>
        </div>
        <div style={{ position: "relative", width: 540, height: 84 }}>
          <div style={{ position: "absolute", left: 0, top: 0, opacity: 1 - eout(ilerle(t, tGorusuruz - 0.3, 0.25)), ...yazi, lineHeight: "42px" }}>
            <div style={{ opacity: aB, fontWeight: 800 }}>for more food science,</div>
            <div style={{ opacity: aS, fontWeight: 500 }}>explained calmly and honestly.</div>
          </div>
          <div style={{ position: "absolute", left: 0, top: 21, opacity: son, transform: `translateY(${(1 - son) * 10}px)`, ...yazi,
            fontWeight: 800, letterSpacing: 3, color: RENK.koyuYesil }}>SEE YOU IN THE NEXT ONE</div>
        </div>
      </div>
    </>
  );
};

export default S57;
