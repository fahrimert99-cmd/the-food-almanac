// Sahne 16 — terazi: standart tarif et suyu, takviyeden az; hazır olanlar daha da az.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "Broth")} capa={[630, 560]} konum={[270, 850]} metin="BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "supplement")} capa={[1320, 640]} konum={[1640, 850]} metin="SUPPLEMENT" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "standard recipe")} metin="STANDARD RECIPE" x={70} y={180} boyut={30} renk={RENK.altin} font="inter" aralik={4} />
      <Baslik t={t} bas={K(0, "clearly less")} metin="CLEARLY LESS" x={66} y={260} boyut={78} renk={RENK.mercan} />
      <Liste t={t} x={70} y={340} boyut={30} aralik={66} isaret="nokta" genislik={420} ogeler={[
        { bas: K(0, "glycine"), metin: "GLYCINE", renk: RENK.altin },
        { bas: K(0, "proline"), metin: "PROLINE", renk: RENK.altin },
        { bas: K(0, "hydroxyproline"), metin: "HYDROXYPROLINE", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(1, "same recipe")} metin="SAME RECIPE" x={1650} y={245} boyut={30} hiza="orta" genislik={440} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "store-bought")} metin="STORE-BOUGHT" x={1650} y={335} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "lower still")} vurgu="LOWER STILL" x={1650} y={400} boyut={66} genislik={400} renk={RENK.mercan} />
    </>
  );
};

export default S16;
