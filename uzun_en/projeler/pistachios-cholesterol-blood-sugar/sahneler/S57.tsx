// Sahne 57: zamanlama — yatma vakti sihirli değil, nişastalı öğünle dene
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Having") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1810])}>
        <Etiket t={t} bas={K(1, "starchy meal")} capa={[500, 620]} konum={[220, 865]} metin="STARCHY MEAL" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "Having")} capa={[900, 350]} konum={[1180, 190]} metin="PISTACHIOS" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "bedtime")} bitis={gec} metin="BEDTIME?" x={1500} y={390} boyut={140} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={K(0, "no proven")} bitis={gec} ad="soru" x={1500} y={560} boyut={120} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "no proven")} bitis={gec} metin="NO PROVEN MAGIC" x={1500} y={700} boyut={76} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "with a")} metin="WITH A MEAL" x={1500} y={390} boyut={124} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "in place")} metin="In place of some of the starch" x={1500} y={490} boyut={40} hiza="orta" genislik={700} />
      <Not t={t} bas={K(1, "reasonable")} metin="A reasonable idea to try" x={1500} y={600} boyut={40} hiza="orta" genislik={700} renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S57;
