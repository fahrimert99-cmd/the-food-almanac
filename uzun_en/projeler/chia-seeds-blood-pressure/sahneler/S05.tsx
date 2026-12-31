// Bölüm kartı: porsiyonda ne var
import React from "react";
import { BolumKarti, Hap, SP, kelimeZamani, pop, RENK } from "../kutuphane";

// ortada, kelimesiyle beliren hap
const PopHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/06", kirp: [150, 100, 1110, 820] },
        { gorsel: "tam/07", kirp: [50, 180, 1010, 900] },
        { gorsel: "tam/08", kirp: [40, 130, 1080, 910] },
      ]} />
      <PopHap t={t} bas={K(1, "judge the claims")} metin="JUDGE THE CLAIMS" x={360} y={790} />
    </>
  );
};

export default S05;
