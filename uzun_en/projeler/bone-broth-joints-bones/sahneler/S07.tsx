// Sahne 7: kaşık ve zincirler; sağda üç amino asit.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        <Etiket t={t} bas={K(0, "gelatin")} capa={[640, 880]} konum={[1050, 820]} metin="JELLIED BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "amino acids")} capa={[492, 267]} konum={[230, 170]} metin="AMINO ACID" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "building blocks")} satirlar={b.satirlar} x={1140} y={250} boyut={116} />
      <Not t={t} bas={K(0, "of protein")} metin="small pieces of protein" x={1144} y={460} boyut={36} />
      <Liste t={t} x={1150} y={560} aralik={104} boyut={52} isaret="nokta" ogeler={[
        { bas: K(1, "glycine"), metin: "Glycine", renk: RENK.altin },
        { bas: K(1, "proline"), metin: "Proline", renk: RENK.yesil },
        { bas: K(1, "hydroxyproline"), metin: "Hydroxyproline", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S07;
