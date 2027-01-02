// Sahne 10 — bölüm kartı: "Many trials, one pattern" (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Kart görselleri: 11 (kavanoz), 12 (kepçe, sahte yazı dışarıda), 14 (terazi)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [1040, 150, 1520, 690] },
  { gorsel: "tam/12", kirp: [300, 140, 940, 620] },
  { gorsel: "tam/14", kirp: [420, 130, 1500, 940] },
];

const HAPLAR = [
  { cumle: 1, ifade: "fairly consistent", metin: "FAIRLY CONSISTENT", renk: RENK.yesil },
  { cumle: 1, ifade: "fairly modest", metin: "FAIRLY MODEST", renk: RENK.altin },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {HAPLAR.map((o) => {
          const [sc, al] = pop(t, K(o.cumle, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999,
              padding: "10px 26px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5,
              color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: o.renk }} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S10;
