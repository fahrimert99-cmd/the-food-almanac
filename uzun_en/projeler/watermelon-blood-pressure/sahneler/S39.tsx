// Sahne 39 — bölüm kartı: güvenlik
import React from "react";
import { BolumKarti, eout, Hap, ilerle, kelimeZamani, RENK, SP } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(1, "few groups"), 0.5));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/43", kirp: [220, 200, 1140, 890] },
        { gorsel: "tam/41", kirp: [220, 175, 1180, 895] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}>
        <Hap metin="A FEW GROUPS: PAUSE FIRST" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};
export default S39;
