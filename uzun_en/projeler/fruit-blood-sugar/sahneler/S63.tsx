// Sahne 63 — kapanış kartı: abone çağrısı, eğitim amaçlı uyarı, veda.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

// Videodan kusursuz 4:3 kırpımlar (62'de çerçeve çizgisi dışarıda)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/62", kirp: [430, 130, 1550, 970] },
  { gorsel: "tam/60", kirp: [100, 130, 1220, 970] },
  { gorsel: "tam/58", kirp: [150, 230, 1270, 1070] },
];

const S63: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const veda = K(2, "See you");
  const [sc, al] = pop(t, K(0, "subscribe"), 0.55);
  const [vs, va] = pop(t, veda, 0.55);
  const kutu = (olcek: number, a: number): React.CSSProperties => ({
    position: "absolute", left: 140, top: 790, transform: `scale(${olcek})`, transformOrigin: "0 50%", opacity: a,
  });
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={kutu(sc, al * sol(t, veda - 0.4))}>
        <Hap metin="SUBSCRIBE" renk={RENK.mercan} boyut={38} />
      </div>
      <div style={kutu(vs, va)}>
        <Hap metin="SEE YOU IN THE NEXT ONE" renk={RENK.yesil} boyut={34} />
      </div>
    </>
  );
};

export default S63;
