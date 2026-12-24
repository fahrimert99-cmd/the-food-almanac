// Sahne 31 — küçük düşüş ve çekinceler; ilaç yerine geçmez.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "Think of it") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "small nudge")} capa={[1420, 700]} konum={[1660, 520]} metin="SMALL NUDGE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cholesterol medicine")} capa={[700, 660]} konum={[700, 915]} metin="CHOLESTEROL MEDICINE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "modest drop")} bitis={son} metin="A MODEST DROP" x={1850} y={175} boyut={80} hiza="sag"
        renk={RENK.koyuYesil} />
      <Liste t={t} x={70} y={105} aralik={76} boyut={34} isaret="nokta" ogeler={[
        { bas: K(0, "very low"), metin: "Certainty rated very low", renk: RENK.mercan, bitis: son },
        { bas: K(0, "nut industry"), metin: "Nut industry funded the review", renk: RENK.altin, bitis: son },
        { bas: K(0, "few of its studies"), metin: "Few studies tested peanuts", renk: RENK.altin, bitis: son },
      ]} />
      <Baslik t={t} bas={K(1, "never a replacement")} metin="NEVER A REPLACEMENT" x={960} y={145} boyut={92} hiza="orta"
        renk={RENK.lacivert} />
    </>
  );
};

export default S31;
