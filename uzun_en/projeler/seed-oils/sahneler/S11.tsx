// Sahne 11 — teori: boncuk zinciri üstünde linoleik → araşidonik → sinyaller.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAra = K(1, "arachidonic acid"), tSin = K(1, "inflammatory signals");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Parcaciklar t={t} bas={K(1, "turn")} kaynak={[400, 515]} hedef={[1010, 515]} kavis={-90} yayilma={60} hedefYayilma={60} tohum="a" />
        <Parcaciklar t={t} bas={tSin} kaynak={[1210, 505]} hedef={[1690, 430]} kavis={-60} yayilma={50} hedefYayilma={50} tohum="b" />
        <Etiket t={t} bas={K(1, "linoleic")} capa={[390, 540]} konum={[400, 340]} metin="LINOLEIC ACID" renk={RENK.altin} />
        <Etiket t={t} bas={tAra} capa={[1010, 470]} konum={[950, 320]} metin="ARACHIDONIC ACID" renk={RENK.mercan} />
        <Etiket t={t} bas={tSin} capa={[1690, 440]} konum={[1450, 280]} metin="INFLAMMATORY SIGNALS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "theory") - 0.15} metin="THE THEORY" x={960} y={160} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "So")} metin="SO, IN THEORY:" x={960} y={705} boyut={30} renk={RENK.gri} hiza="orta" font="inter" aralik={6} />
      <AdimAkisi t={t} x={960} y={805} boyut={34} numarali={false} adimlar={[
        { bas: K(2, "more oil"), metin: "MORE OIL", renk: RENK.altin },
        { bas: K(2, "more arachidonic"), metin: "MORE ARACHIDONIC ACID", renk: RENK.mercan },
        { bas: K(2, "more inflammation"), metin: "MORE INFLAMMATION", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S11;
