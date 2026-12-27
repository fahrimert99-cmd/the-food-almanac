// Sahne 31 — bölüm kartı: neyin yerine?
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "replaces"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/26", kirp: [120, 250, 1000, 910] },
        { gorsel: "tam/28", kirp: [140, 260, 1100, 980] },
        { gorsel: "tam/32", kirp: [180, 380, 940, 950] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="WHAT IT REPLACES" renk={RENK.altin} boyut={34} />
      </div>
    </>
  );
};

export default S31;
