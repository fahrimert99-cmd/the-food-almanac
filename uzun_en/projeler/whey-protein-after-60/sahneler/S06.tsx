import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c1 = c[1].bas;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} bas={K(0, "Protein")} bitis={c1 - 0.2} capa={[1200, 690]} konum={[1700, 760]} metin="WHEY SHAKE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "chair")} capa={[800, 500]} konum={[360, 700]} metin="OUT OF A CHAIR" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "stairs")} capa={[1330, 450]} konum={[1630, 560]} metin="UP THE STAIRS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "building blocks")} bitis={c1 - 0.2} metin="BUILDING" x={70} y={300} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "building blocks") + 0.15} bitis={c1 - 0.2} metin="BLOCKS" x={70} y={420} boyut={104} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "repair")} bitis={c1 - 0.2} metin="for muscle repair and upkeep" x={74} y={500} boyut={36} genislik={520} />
      <Baslik t={t} bas={K(1, "Muscle")} metin="MUSCLE &" x={70} y={250} boyut={90} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "strength tend")} metin="STRENGTH" x={70} y={355} boyut={90} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "decline")} metin="TEND TO DECLINE" x={70} y={460} boyut={64} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "with age")} metin="with age" x={74} y={515} boyut={36} />
    </>
  );
};

export default S06;
