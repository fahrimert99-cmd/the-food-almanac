// Sahne 58 — kalp ve kas: üç basit adım (görsel solda, yazılar boş sağ tarafta).
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1840])} />
      <BaslikBlok t={t} bas={K(0, "heart")} satirlar={s.meta.baslik!.satirlar} x={1520} y={220} boyut={120} hiza="orta" />
      <Liste t={t} x={1215} y={460} aralik={112} boyut={38} genislik={660} isaret="onay" ogeler={[
        { bas: K(1, "Keep portions"), metin: "MODEST PORTIONS" },
        { bas: K(1, "watch saturated"), metin: "WATCH SAT FAT + SALT", renk: RENK.altin },
        { bas: K(1, "protein from"), metin: "VARIED PROTEIN" },
      ]} />
    </>
  );
};

export default S58;
