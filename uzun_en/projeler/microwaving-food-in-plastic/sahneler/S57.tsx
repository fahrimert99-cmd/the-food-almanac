// Bitiş kartı: son bölümden üç görsel; "subscribe" anında tek küçük hap.
import React from "react";
import { BolumKarti, Hap, RENK, kelimeZamani, pop, type SP } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/54", kirp: [80, 140, 1080, 890] },
        { gorsel: "tam/55", kirp: [320, 120, 1480, 990] },
        { gorsel: "tam/56", kirp: [560, 330, 1480, 1020] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: a, transform: `scale(${sc})` }}>
        <Hap metin="SUBSCRIBE" renk={RENK.mercan} boyut={38} />
      </div>
    </>
  );
};

export default S;
