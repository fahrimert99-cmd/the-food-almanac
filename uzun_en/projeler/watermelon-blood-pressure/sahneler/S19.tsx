// Sahne 19 — bölüm kartı: yalnız meyve.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [{ bas: K(1, "eat"), ad: "EAT IT" }, { bas: K(1, "drink"), ad: "DRINK IT" }];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/20", kirp: [1250, 350, 1810, 770] },
        { gorsel: "tam/24", kirp: [110, 290, 910, 890] },
        { gorsel: "tam/26", kirp: [140, 270, 1020, 930] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 760, display: "flex", gap: 24 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return <div key={h.ad} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={h.ad} renk={RENK.mercan} boyut={32} /></div>;
        })}
      </div>
    </>
  );
};

export default S19;
