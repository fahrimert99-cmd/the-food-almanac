// Sahne 50 — levodopa uyarısı.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(1, "Don't") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "levodopa")} capa={[1300, 840]} konum={[1660, 700]} metin="LEVODOPA DOSE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "protein")} capa={[540, 560]} konum={[250, 470]} metin="PROTEIN" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Parkinson's")} bitis={degis} metin="American Parkinson Disease Association" />
      <Baslik t={t} bas={K(0, "reduce")} bitis={degis} metin="A DOSE MAY WORK LESS" x={70} y={190} boyut={80} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "in some people")} bitis={degis} metin="In some people" x={74} y={250} boyut={38} renk={RENK.koyuYesil} agirlik={800} />
      <Liste t={t} x={70} y={90} aralik={84} isaret="carpi" genislik={900} ogeler={[
        { bas: K(1, "cut protein"), metin: "Don't cut protein on your own", renk: RENK.mercan },
        { bas: K(1, "change timing"), metin: "Don't change timing on your own", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={70} y={258} isaret="onay" genislik={900} ogeler={[{ bas: K(2, "Talk"), metin: "Talk with your care team" }]} />
    </>
  );
};

export default S50;
