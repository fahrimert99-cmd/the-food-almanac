// Sahne 39 — bölüm kartı: beş basit adım.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/40", kirp: [220, 300, 1020, 900] },
  { gorsel: "tam/41", kirp: [320, 180, 1400, 990] },
  { gorsel: "tam/42", kirp: [150, 240, 1070, 930] },
];

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "five simple steps");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 28 }}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const [sc, al] = pop(t, bas + i * 0.18, 0.45);
          return (
            <div key={n} style={{ width: 82, height: 82, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff", opacity: al,
              transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 42 }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S39;
