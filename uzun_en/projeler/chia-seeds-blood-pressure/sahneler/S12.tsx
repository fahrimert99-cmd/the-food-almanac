// Sahne 12 — bölüm kartı: tansiyon denemeleri.
import React from "react";
import { BolumKarti, RENK, SP, AdimAkisi, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/16", kirp: [180, 320, 1140, 1040] },
        { gorsel: "tam/14", kirp: [80, 270, 880, 870] },
        { gorsel: "tam/15", kirp: [1020, 250, 1760, 805] },
      ]} />
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <AdimAkisi t={t} numarali={false} x={520} y={820} boyut={28} adimlar={[
          { bas: K(1, "individual"), metin: "SINGLE TRIALS", renk: RENK.yesil },
          { bas: K(1, "added together"), metin: "ADDED TOGETHER", renk: RENK.koyuYesil },
        ]} />
      </div>
    </>
  );
};

export default S12;
