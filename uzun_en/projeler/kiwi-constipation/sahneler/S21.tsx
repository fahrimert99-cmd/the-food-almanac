// Sahne 21 — ölçüt: kum saati ve defter; sağ üstte tanım ve iki koşul.
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1830])} />
      <BaslikBlok t={t} bas={K(0, "complete")} satirlar={["COMPLETE SPONTANEOUS", "BOWEL MOVEMENTS"]} x={1140} y={150} boyut={66} />
      <Liste t={t} x={1150} y={290} aralik={82} boyut={32} genislik={700} isaret="onay" ogeler={[
        { bas: K(1, "without a laxative"), metin: "NO LAXATIVE" },
        { bas: K(1, "actually finished"), metin: "FELT FINISHED" },
      ]} />
      <Not t={t} bas={K(2, "stricter")} metin="Stricter than counting every trip" x={1150} y={456} boyut={34} renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S21;
