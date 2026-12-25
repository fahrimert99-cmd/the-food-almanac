// Sahne 3: boş defter sayfasına üç soru
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={385} y={335} boyut={66} renk={RENK.koyuYesil} />
        <Liste t={t} x={385} y={430} aralik={112} boyut={30} genislik={560} ogeler={[
          { bas: K(0, "worth trying"), metin: "WORTH TRYING?" },
          { bas: K(0, "how much"), metin: "HOW MUCH IS TOO MUCH?", renk: RENK.altin },
          { bas: K(0, "who shouldn't"), metin: "WHO SHOULDN'T?", renk: RENK.mercan },
        ]} />
        <Etiket t={t} bas={K(0, "trying")} capa={[1100, 560]} konum={[1610, 330]} metin="MAGNESIUM" renk={RENK.altin} />
      </Kamera>
    </>
  );
};

export default S03;
