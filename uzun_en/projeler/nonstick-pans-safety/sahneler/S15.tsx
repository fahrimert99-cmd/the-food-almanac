// Sahne 15 — bölüm kartı: çizikten ne kopuyor.
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/16", kirp: [600, 280, 1480, 940] },
  { gorsel: "tam/18", kirp: [940, 260, 1820, 920] },
  { gorsel: "tam/17", kirp: [560, 90, 1040, 450] },
];

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCevap = K(2, "better answers");
  // iki soru sorulduğunda gelir; ilki "daha iyi cevaplanmış" olarak işaretlenir
  const SORULAR = [
    { bas: K(1, "What actually"), metin: "WHAT COMES OFF?", ikon: "onay" as const, renk: RENK.yesil },
    { bas: K(1, "does it matter"), metin: "DOES IT MATTER?", ikon: "soru" as const, renk: RENK.altin },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 24 }}>
        {SORULAR.map((q) => {
          const [sc, al] = pop(t, q.bas, 0.5);
          const [si, ai] = pop(t, tCevap, 0.5);
          return (
            <div key={q.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999,
              padding: "10px 26px 10px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5,
              color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <span style={{ width: 44, height: 44, borderRadius: "50%", background: ai > 0 ? q.renk : "#C9C3B5",
                display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${ai > 0 ? si : 1})` }}>
                <IkonYol ad={ai > 0 ? q.ikon : "soru"} boyut={28} renk="#fff" />
              </span>
              {q.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S15;
