// Sahne 5 — bölüm kartı: mantar bitki de hayvan da değil.
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [420, 150, 1180, 720] },
  { gorsel: "tam/08", kirp: [120, 180, 920, 780] },
  { gorsel: "tam/04", kirp: [400, 150, 1520, 990] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {[["a plant", "NOT A PLANT"], ["an animal", "NOT AN ANIMAL"]].map(([ifade, metin]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.5);
          return (
            <div key={metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap",
              background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 26px 10px 18px",
              fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
              <IkonYol ad="carpi" boyut={28} renk={RENK.mercan} kalinlik={8} />
              {metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S05;
