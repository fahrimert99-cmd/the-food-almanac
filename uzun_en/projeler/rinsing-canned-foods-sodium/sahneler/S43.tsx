// Sahne 43 — bölüm kartı: beş adım.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/44", kirp: [620, 60, 1300, 570] },
  { gorsel: "tam/45", kirp: [60, 60, 1000, 765] },
  { gorsel: "tam/47", kirp: [360, 130, 1430, 933] },
];

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(0, "five");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, display: "flex", gap: 24 }}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const [sc, al] = pop(t, bas + i * 0.13, 0.45);
          return (
            <div key={n} style={{ width: 82, height: 82, borderRadius: "50%", background: RENK.lacivert, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 42, opacity: al, transform: `scale(${sc})` }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S43;
