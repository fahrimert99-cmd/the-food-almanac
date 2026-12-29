// Sahne 54 — özet 3: daha sağlam seçenekler listesi, sonunda çorba.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "strength")} capa={[1000, 700]} konum={[1000, 900]} metin="STRENGTH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "walking")} capa={[420, 700]} konum={[300, 900]} metin="WALKING" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "soup")} capa={[1500, 720]} konum={[1590, 900]} metin="ENJOY YOUR SOUP" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={330} y={130} aralik={80} boyut={36} isaret="onay" genislik={620} ogeler={[
        { bas: K(0, "Calcium"), metin: "CALCIUM FOODS" },
        { bas: K(0, "vitamin D"), metin: "VITAMIN D" },
      ]} />
      <Liste t={t} x={1030} y={130} aralik={80} boyut={36} isaret="onay" genislik={720} ogeler={[
        { bas: K(0, "regular strength"), metin: "STRENGTH + WALKING" },
        { bas: K(0, "bone density"), metin: "BONE DENSITY TEST" },
      ]} />
      <Baslik t={t} bas={K(0, "better bets")} metin="THE BETTER BETS" x={960} y={68} boyut={68} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S54;
