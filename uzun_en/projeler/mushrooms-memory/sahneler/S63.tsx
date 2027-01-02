import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

// Kapanış kartı: abone ol
const S63: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/61", kirp: [280, 100, 1160, 760] },
        { gorsel: "tam/60", kirp: [260, 380, 900, 860] },
        { gorsel: "tam/62", kirp: [600, 300, 1480, 960] },
      ]} />
      <AdimAkisi t={t} x={270} y={810} boyut={38} numarali={false} adimlar={[
        { bas: K(0, "subscribe"), metin: "SUBSCRIBE", renk: RENK.mercan },
      ]} />
    </>
  );
};
export default S63;
