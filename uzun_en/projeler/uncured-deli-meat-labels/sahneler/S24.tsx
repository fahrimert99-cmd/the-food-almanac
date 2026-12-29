// Sahne 24 — göreli artış: küçük tabak (tek kişi) / büyük yığın (miktar); Group 1 = kesinlik, güç değil.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tG = K(2, "Group 1");
  const cik = tG - 0.3;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 34, 1800])}>
        <Etiket t={t} bas={K(1, "remains small")} bitis={cik} capa={[500, 640]} konum={[430, 370]} metin="SMALL FOR ONE PERSON" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "rises with")} bitis={cik} capa={[1420, 420]} konum={[1430, 240]} metin="RISES WITH AMOUNT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "relative increase")} bitis={cik} metin="A RELATIVE INCREASE" x={960} y={140} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tG} metin="WHAT GROUP 1 MEANS" x={960} y={140} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(2, "how sure")} ad="onay" x={340} y={874} boyut={76} />
      <Not t={t} bas={K(2, "how sure")} metin="HOW SURE SCIENTISTS ARE" x={396} y={854} boyut={32} agirlik={800} />
      <Ikon t={t} bas={K(2, "not how strong")} ad="carpi" x={1100} y={874} boyut={76} zemin={RENK.mercan} />
      <Not t={t} bas={K(2, "not how strong")} metin="NOT HOW STRONG THE DANGER" x={1156} y={854} boyut={32} agirlik={800} />
    </>
  );
};

export default S24;
