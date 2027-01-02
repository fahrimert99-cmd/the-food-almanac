// Sahne 5 — bölüm kartı: iki bileşik ailesi (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [180, 200, 1060, 860] },
  { gorsel: "tam/04", kirp: [500, 300, 1420, 990] },
  { gorsel: "tam/07", kirp: [180, 260, 1100, 950] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "HCAs"), metin: "HCAs", renk: RENK.mercan },
    { bas: K(1, "PAHs"), metin: "PAHs", renk: RENK.altin },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 24 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, background: h.renk, color: "#fff", borderRadius: 999,
              padding: "10px 44px", fontFamily: INTER, fontWeight: 800, fontSize: 44, boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>{h.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S05;
