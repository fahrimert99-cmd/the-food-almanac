// Sahne 37 — bölüm kartı PART 6: 30 yaş üstü günlük alım (erkek 420, kadın 320 mg), yiyecek + içecek.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/42", kirp: [330, 150, 1370, 930] },
  { gorsel: "tam/40", kirp: [480, 270, 1520, 1050] },
  { gorsel: "tam/41", kirp: [560, 140, 1800, 1070] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "over 30"), metin: "ADULTS OVER 30", renk: RENK.altin },
    { bas: K(0, "everything you eat"), metin: "FOOD + DRINK, ALL COUNTED", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al * sol(t, 1e9), display: "flex", alignItems: "center", gap: 12,
              background: RENK.kagitAcik, border: `3px solid ${h.renk}`, borderRadius: 999, padding: "10px 24px 10px 18px", whiteSpace: "nowrap",
              fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1, color: RENK.murekkep }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: h.renk }} />{h.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S37;
