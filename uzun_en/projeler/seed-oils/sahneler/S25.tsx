// Sahne 25
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Bölüm görselleri: makara, kum saati, çekmece (kusursuz 4:3 kırpımlar)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/26", kirp: [60, 130, 980, 820] },
  { gorsel: "tam/27", kirp: [100, 170, 1100, 920] },
  { gorsel: "tam/28", kirp: [60, 100, 980, 790] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "fair hearing"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="A FAIR HEARING" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S25;
