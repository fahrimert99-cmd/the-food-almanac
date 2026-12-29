// Sahne 25 — bölüm kartı: gün aşırı oruç.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/27", kirp: [560, 450, 1100, 855] },
  { gorsel: "tam/29", kirp: [180, 240, 980, 840] },
  { gorsel: "tam/31", kirp: [100, 190, 1100, 940] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(0, "fasting every other day");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {/* gün aşırı düzen: oruç / yemek */}
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 12 }}>
        {Array.from({ length: 6 }, (_, i) => {
          const [sc, al] = pop(t, bas + i * 0.14, 0.4);
          const oruc = i % 2 === 0;
          return (
            <div key={i} style={{ width: 108, height: 62, borderRadius: 14, transform: `scale(${sc})`, opacity: al,
              background: oruc ? RENK.lacivert : RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`,
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 24,
              letterSpacing: 1.5, color: oruc ? "#fff" : RENK.lacivert }}>{oruc ? "FAST" : "EAT"}</div>
          );
        })}
      </div>
    </>
  );
};

export default S25;
