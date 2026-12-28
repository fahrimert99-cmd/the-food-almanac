// Sahne 38 — bölüm kartı: "The honest part" (PART 4).
import React from "react";
import { BolumKarti, INTER, IkonYol, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/39", kirp: [150, 180, 1230, 990] },
  { gorsel: "tam/40", kirp: [480, 130, 1560, 940] },
  { gorsel: "tam/41", kirp: [100, 100, 1220, 940] },
];

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "can and"), metin: "CAN TELL", renk: RENK.yesil, ikon: "onay" as const },
    { bas: K(0, "cannot"), metin: "CANNOT TELL", renk: RENK.mercan, ikon: "carpi" as const },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 24 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.45);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
              background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 28px 10px 20px",
              fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.murekkep }}>
              <IkonYol ad={o.ikon} boyut={32} renk={o.renk} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S38;
