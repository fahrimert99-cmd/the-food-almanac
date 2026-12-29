// Sahne 29 — çalışmanın sınırları ve sıradaki bölüme köprü.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1840])}>
        <Etiket t={t} bas={K(0, "did not finish")} capa={[1600, 650]} konum={[1640, 910]} metin="DROPPED OUT" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={70} y={60} aralik={84} boyut={36} isaret="nokta" genislik={760} ogeler={[
        { bas: K(0, "maker"), metin: "MAKER HELPED PAY", renk: RENK.altin },
        { bas: K(0, "more than one in five"), metin: "OVER 1 IN 5 DID NOT FINISH", renk: RENK.altin },
        { bas: K(0, "measured"), metin: "DENSITY, NOT FRACTURES", renk: RENK.altin },
      ]} />
      <BaslikBlok t={t} bas={K(1, "next part")} satirlar={["NEXT: A MINERAL"]} x={1860} y={170} boyut={76} hiza="sag" />
      <BaslikBlok t={t} bas={K(1, "surprise")} satirlar={["SURPRISE"]} x={1860} y={265} boyut={76} hiza="sag" renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S29;
