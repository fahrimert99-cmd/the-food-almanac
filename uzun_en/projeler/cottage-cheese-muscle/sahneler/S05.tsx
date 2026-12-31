// Sahne 5 — süzgeç ve peynir altı suyu; solda yapım adımları sırayla.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/05" sinirla={false} pencere={kameraYolu(t, s.sure, [-590, -110, 2350], [-550, -90, 2270])}>
        <Etiket t={t} bas={K(1, "soft curds")} capa={[960, 300]} konum={[410, 210]} metin="CURDS" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "watery whey")} capa={[962, 690]} konum={[1240, 700]} metin="WHEY" renk={RENK.koyuYesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "begins")} metin="HOW IT'S MADE" x={60} y={200} boyut={84} renk={RENK.lacivert} />
      <Liste t={t} x={64} y={300} aralik={92} boyut={36} genislik={620} ogeler={[
        { bas: K(0, "milk"), metin: "Start with milk" },
        { bas: K(1, "soured"), metin: "Sour it" },
        { bas: K(1, "soft curds"), metin: "Soft curds set" },
        { bas: K(1, "drained"), metin: "Drain the whey" },
        { bas: K(2, "rich in protein"), metin: "Rich in protein", renk: RENK.altin },
        { bas: K(3, "mixed with cream"), metin: "Some add cream", renk: RENK.altin },
        { bas: K(3, "quite salty"), metin: "Often quite salty", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S05;
