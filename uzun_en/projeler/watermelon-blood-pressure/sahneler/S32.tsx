// Sahne 32 — bölüm kartı: kâse mi kapsül mü?
import React from "react";
import { BolumKarti, eout, Hap, ilerle, kelimeZamani, RENK, SP } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(1, "How much"), 0.5));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/33", kirp: [110, 100, 850, 655] },
        { gorsel: "tam/37", kirp: [190, 300, 1070, 960] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}>
        <Hap metin="HOW MUCH PER SERVING?" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};
export default S32;
