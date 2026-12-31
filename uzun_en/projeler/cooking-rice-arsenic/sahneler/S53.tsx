// Sahne 53 — ara sıra / her gün / korkuya gerek yok.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas - 0.2, t3 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "cooking method")} bitis={t3} capa={[950, 455]} konum={[960, 285]} metin="COOKING METHOD" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "variety")} bitis={t3} capa={[420, 570]} konum={[230, 320]} metin="SOME VARIETY" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "now and then")} bitis={t2} metin="NOW AND THEN?" x={960} y={90} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "added risk")} bitis={t2} metin="VERY SMALL ADDED RISK" x={960} y={182} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "every day")} bitis={t3} metin="EVERY DAY?" x={960} y={90} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "worth the effort")} bitis={t3} metin="WORTH THE EFFORT" x={960} y={182} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "fear")} metin="NO NEED FOR FEAR" x={960} y={90} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "throw out")} metin="DON'T TOSS YOUR RICE" x={960} y={182} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S53;
