// Sahne 13 — sabun ve deterjan önerilmiyor.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYok = K(0, "does not recommend"), tSabun = K(0, "soap"), tDet = K(0, "detergent");
  const tYikama = K(0, "commercial produce wash"), tGozenek = K(1, "porous"), tEmer = K(1, "absorb");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [60, 30, 1800])}>
        <Ikon t={t} bas={tSabun} ad="carpi" x={1420} y={640} boyut={150} zemin={RENK.mercan} />
        <Etiket t={t} bas={tGozenek} metin="POROUS PRODUCE" capa={[960, 560]} konum={[900, 370]} renk={RENK.altin} />
        <Parcaciklar t={t} bas={tEmer} kaynak={[1330, 600]} hedef={[960, 640]} kavis={-200} adet={24} yayilma={60} renk={RENK.mercan} tohum="s13" />
      </Kamera>
      <Baslik t={t} bas={tYok} metin="NO SOAP" x={80} y={210} boyut={130} renk={RENK.mercan} />
      <Not t={t} bas={tYikama} metin="FDA advice" x={86} y={300} boyut={32} renk={RENK.gri} />
      <Liste t={t} x={86} y={380} isaret="carpi" boyut={36} genislik={480} ogeler={[
        { bas: tSabun, metin: "SOAP", renk: RENK.mercan },
        { bas: tDet, metin: "DETERGENT", renk: RENK.mercan },
        { bas: tYikama, metin: "PRODUCE WASH", renk: RENK.mercan },
      ]} />
      <Baslik t={t} bas={tEmer} metin="can absorb them" x={900} y={190} boyut={44} renk={RENK.lacivert} hiza="orta" font="inter" />
    </>
  );
};

export default S13;
