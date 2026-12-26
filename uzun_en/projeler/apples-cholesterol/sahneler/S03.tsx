// Sahne 3 — videonun üç sorusu: hangi biçim, ne kadar, kim dikkat etmeli.
import React from "react";
import { Baslik, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 30, 1900], [30, 60, 1820])} />
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={1170} y={135} boyut={34} renk={RENK.altin} font="inter" aralik={8} />
      <Liste t={t} x={1170} y={195} aralik={100} boyut={40} genislik={700}
        ogeler={[
          { bas: K(0, "which form"), metin: "WHICH FORM?", renk: RENK.yesil },
          { bas: K(0, "how much"), metin: "HOW MUCH?", renk: RENK.altin },
          { bas: K(0, "who should"), metin: "WHO SHOULD TAKE CARE?", renk: RENK.mercan },
        ]} />
    </>
  );
};

export default S03;
