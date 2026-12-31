// Sahne 21 — altı pirinç çeşidi, dört yöntem; "parboiling" tanımı.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPar = K(2, "Parboiling");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "white rice")} capa={[300, 640]} konum={[210, 300]} metin="3 WHITE KINDS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "brown rice")} capa={[760, 530]} konum={[920, 300]} metin="3 BROWN KINDS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "four different") - 0.1} satirlar={["FOUR WAYS", "TO COOK"]} x={1500} y={170} boyut={104} hiza="orta" />
      <Liste t={t} x={1300} y={390} aralik={86} boyut={40} genislik={560} ogeler={[
        { bas: K(0, "unwashed"), metin: "Unwashed", renk: RENK.lacivert },
        { bas: K(0, " washed,") + 0.05, metin: "Washed", renk: RENK.lacivert },
        { bas: K(0, "pre-soaked"), metin: "Pre-soaked", renk: RENK.lacivert },
        { bas: K(0, "parboiled first"), metin: "Parboiled first", renk: RENK.yesil },
      ]} />
      <Not t={t} bas={K(1, "measured")} metin="THEN: MEASURE WHAT'S LEFT" x={1500} y={750} boyut={30} agirlik={800} renk={RENK.altin} hiza="orta" genislik={640} />
      {t >= tPar && (
        <AdimAkisi t={t} x={1470} y={865} boyut={28} adimlar={[
          { bas: K(2, "short first boil"), metin: "SHORT BOIL", renk: RENK.yesil },
          { bas: K(2, "poured out"), metin: "POUR IT OUT", renk: RENK.mercan },
        ]} />
      )}
    </>
  );
};

export default S21;
