// Sahne 51 — bölüm kartı: "Recap". Kart görselleri özet sahnelerinden kırpımlar.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/52", kirp: [230, 380, 890, 875] },
  { gorsel: "tam/53", kirp: [530, 420, 1330, 1020] },
  { gorsel: "tam/54", kirp: [60, 160, 1000, 865] },
];
const BASLIKLAR = [
  { metin: "SHORT TERM", renk: RENK.altin },
  { metin: "LONG TERM", renk: RENK.yesil },
  { metin: "VERY HIGH", renk: RENK.mercan },
];

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        {BASLIKLAR.map((o, i) => {
          const [sc, al] = pop(t, K(0, "recap") + i * 0.2, 0.45);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={o.metin} renk={o.renk} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S51;
