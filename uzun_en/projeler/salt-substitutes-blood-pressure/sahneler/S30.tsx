// Sahne 30 — bölüm kartı: Çin sizin mutfağınız değil (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/31", kirp: [340, 80, 1580, 1010] },
  { gorsel: "tam/32", kirp: [80, 140, 1240, 1010] },
  { gorsel: "tam/33", kirp: [320, 75, 1660, 1080] },
];

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(3, "Where"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="MOST OF YOUR SALT: FROM WHERE?" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S30;
