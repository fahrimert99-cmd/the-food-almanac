// Sahne 59 — denemek isteyene: kuvvet egzersizi, protein, gerekirse önce doktor.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(0, "strength exercise")} capa={[420, 420]} konum={[310, 165]} metin="STRENGTH EXERCISE" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "enough protein")} capa={[1190, 510]} konum={[1590, 250]} metin="ENOUGH PROTEIN" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "talk with your doctor")} capa={[1570, 815]} konum={[1610, 390]} metin="DOCTOR FIRST" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "If you want")} metin="IF YOU TRY IT" x={960} y={84} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Liste t={t} x={60} y={690} aralik={82} boyut={38} isaret="nokta" genislik={560} ogeler={[
        { bas: K(1, "diabetes"), metin: "Diabetes medicines", renk: RENK.mercan },
        { bas: K(1, "heart medicines"), metin: "Heart medicines", renk: RENK.mercan },
        { bas: K(1, "feel frail"), metin: "Feeling frail", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S59;
