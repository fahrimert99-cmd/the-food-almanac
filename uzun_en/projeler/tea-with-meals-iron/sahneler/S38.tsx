// Sahne 38 — uyarı işaretleri, ardından basit testler ve ferritin.
import React from "react";
import { Baslik, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit = K(1, "Simple") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])} />
      <Baslik t={t} bas={K(0, "Warning signs")} bitis={bit} metin="WARNING SIGNS" x={70} y={240} boyut={76} renk={RENK.lacivert} />
      <Liste t={t} x={70} y={330} aralik={110} boyut={34} isaret="nokta" genislik={480} ogeler={[
        { bas: K(0, "unusual tiredness"), metin: "Unusual tiredness", renk: RENK.mercan, bitis: bit },
        { bas: K(0, "shortness of breath"), metin: "Shortness of breath", renk: RENK.mercan, bitis: bit },
      ]} />
      <Liste t={t} x={1440} y={330} aralik={110} boyut={34} isaret="nokta" genislik={450} ogeler={[
        { bas: K(0, "pale skin"), metin: "Pale skin", renk: RENK.mercan, bitis: bit },
        { bas: K(0, "feeling lightheaded"), metin: "Lightheaded", renk: RENK.mercan, bitis: bit },
      ]} />
      <Baslik t={t} bas={K(1, "Simple tests")} metin="SIMPLE TESTS" x={1860} y={240} boyut={84} hiza="sag" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "your doctor")} metin="ordered by your doctor" x={1860} y={370} hiza="sag" boyut={32} />
      <Not t={t} bas={K(1, "check your iron")} metin="to check your iron" x={1860} y={310} hiza="sag" boyut={38} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "ferritin")} vurgu="FERRITIN" not="a measure of your iron reserves" x={1660} y={620}
        genislik={440} boyut={84} renk={RENK.koyuYesil} />
    </>
  );
};

export default S38;
