// Sahne 47 — bölüm kartı: dikkatli deneme.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "doctor or pharmacist"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/48", kirp: [170, 190, 970, 790] },
        { gorsel: "tam/51", kirp: [40, 250, 1080, 1030] },
        { gorsel: "tam/53", kirp: [240, 250, 1000, 820] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%" }}>
        <Hap metin="DOCTOR OR PHARMACIST FIRST" renk={RENK.yesil} />
      </div>
    </>
  );
};

export default S47;
