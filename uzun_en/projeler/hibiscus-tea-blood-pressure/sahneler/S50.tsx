// Sahne 50 — diş minesini koru.
import React from "react";
import { AdimAkisi, Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(3, "Drink");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(2, "herbal teas")} bitis={son} capa={[1100, 520]} konum={[1640, 400]} metin="ACIDIC" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "teeth")} bitis={son} capa={[1450, 720]} konum={[1700, 620]} metin="TEETH" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "rinse")} capa={[700, 600]} konum={[260, 500]} metin="WATER" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(2, "lab tests")} />
      <Baslik t={t} bas={K(1, "Protect")} metin="PROTECT YOUR TEETH" x={960} y={140} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <AdimAkisi t={t} x={960} y={250} boyut={28} numarali={false} adimlar={t < son ? [
        { bas: K(2, "wore enamel"), metin: "LAB TESTS: SOME WORE ENAMEL MORE THAN ORANGE JUICE", renk: RENK.mercan },
      ] : []} />
      <AdimAkisi t={t} x={960} y={250} boyut={30} adimlar={[
        { bas: K(3, "with meals"), metin: "WITH MEALS", renk: RENK.yesil },
        { bas: K(3, "rather than sipping"), metin: "NO ALL-DAY SIPPING", renk: RENK.mercan },
        { bas: K(3, "rinse"), metin: "RINSE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S50;
