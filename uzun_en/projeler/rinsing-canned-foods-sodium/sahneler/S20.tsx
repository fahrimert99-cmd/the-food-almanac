// Sahne 20 — bölüm kartı: etiket ifadeleri.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(1, "FDA"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/22", kirp: [190, 210, 1130, 915] },
        { gorsel: "tam/24", kirp: [150, 190, 1190, 970] },
        { gorsel: "tam/26", kirp: [360, 60, 1600, 990] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 815, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="FDA DEFINITIONS" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S20;
