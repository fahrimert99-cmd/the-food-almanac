// Sahne 36 — öğle yemeğinde işlenmiş et yerine peynir (takas) / burgerde fazladan peynir (ekleme).
import React from "react";
import { AdimAkisi, Baslik, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])} />
      <Baslik t={t} bas={K(0, "processed meat")} metin="INSTEAD OF" x={560} y={185} boyut={66} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "processed meat") + 0.18} metin="PROCESSED MEAT" x={560} y={270} boyut={66} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "lunch")} metin="a lunch sandwich" x={560} y={320} hiza="orta" genislik={500} boyut={32} />
      <AdimAkisi t={t} x={1390} y={915} boyut={30} numarali={false}
        adimlar={[{ bas: K(0, "extra cheese"), metin: "EXTRA CHEESE ON TOP", renk: RENK.mercan }]} />
      <Ikon t={t} bas={K(1, "swap")} ad="onay" x={180} y={420} boyut={110} />
      <AdimAkisi t={t} x={560} y={915} boyut={32} numarali={false}
        adimlar={[{ bas: K(1, "swap"), metin: "ONE IS A SWAP", renk: RENK.yesil }]} />
      <AdimAkisi t={t} x={960} y={220} boyut={26} numarali={false}
        adimlar={[{ bas: K(2, "saturated fat"), metin: "+ SAT FAT", renk: RENK.mercan }]} />
      <AdimAkisi t={t} x={960} y={310} boyut={26} numarali={false}
        adimlar={[{ bas: K(2, "salt"), metin: "+ SALT", renk: RENK.mercan }]} />
    </>
  );
};

export default S36;
