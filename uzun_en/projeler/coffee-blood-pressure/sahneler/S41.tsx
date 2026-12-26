import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

// Bölüm 6 kartı: ölçümü zamanla
const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/43", kirp: [130, 90, 1290, 960] },
        { gorsel: "tam/44", kirp: [460, 150, 900, 480] },
        { gorsel: "tam/42", kirp: [60, 200, 1100, 980] },
      ]} />
      <AdimAkisi t={t} x={520} y={800} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "home monitor"), metin: "HOME MONITOR", renk: RENK.koyuYesil },
        { bas: K(1, "badly timed"), metin: "COFFEE TIMING", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S41;
