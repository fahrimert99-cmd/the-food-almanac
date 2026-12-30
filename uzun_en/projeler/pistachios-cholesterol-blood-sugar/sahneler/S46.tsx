import React from "react";
import { BolumKarti, Hap, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/50", kirp: [80, 170, 1000, 860] },
        { gorsel: "tam/47", kirp: [110, 240, 1180, 1042] },
        { gorsel: "tam/49", kirp: [280, 250, 940, 745] },
      ]} />
      <Hap metin="WATCH YOUR BLOOD PRESSURE" renk={RENK.mercan} boyut={32} style={{ position: "absolute", left: 140, top: 780, opacity: eout(ilerle(t, K(0, "watch your"), 0.5)) }} />
    </>
  );
};

export default S46;
