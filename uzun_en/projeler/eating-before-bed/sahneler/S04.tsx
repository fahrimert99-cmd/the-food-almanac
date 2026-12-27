// Sahne 4 — kanal tanıtımı, sonra uyku laboratuvarı: aynı yemek, iki saat.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tMarka = K(0, "The Food Almanac");
  const cikis = c[1].bas - 0.1;
  const tLab = K(1, "sleep laboratory");
  const tIki = K(1, "two different times");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [60, 50, 1760])}>
        <Etiket t={t} bas={tLab} capa={[900, 760]} konum={[1180, 870]} metin="SLEEP LABORATORY" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={tMarka} bitis={cikis} metin={MARKA.filigran} x={60} y={250} boyut={72} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "one dinner")} metin="ONE DINNER," x={60} y={220} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={tIki} metin="TWO TIMES" x={60} y={340} boyut={104} renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={420} y={470} boyut={30} numarali={false} adimlar={[
        { bas: tIki + 0.3, metin: "EARLY", renk: RENK.altin },
        { bas: tIki + 0.55, metin: "LATE", renk: RENK.lacivert },
      ]} />
    </>
  );
};

// açılışta kanal adı büyük yazıldığı için filigran gizlenir
export const ayar = { filigran: false };

export default S04;
