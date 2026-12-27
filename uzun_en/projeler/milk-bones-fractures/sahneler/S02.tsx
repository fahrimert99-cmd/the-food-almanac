import React from "react";
import { Baslik, BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Terazi: çalışmalar çelişiyor; boş kefede soru işareti
const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "milk")} capa={[300, 640]} konum={[300, 870]} metin="MILK" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "large studies")} bitis={gec} metin="LARGE STUDIES:" x={1450} y={380} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "barely helps")} bitis={gec} metin="BARELY HELPS" x={1450} y={510} boyut={112} hiza="orta" renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "difference")} satirlar={s.meta.baslik?.satirlar ?? ["SO WHICH", "IS IT?"]} x={1450} y={360}
        boyut={140} hiza="orta" />
      <Baslik t={t} bas={K(1, "missing")} metin="WHAT WAS MISSING?" x={1450} y={700} boyut={38} hiza="orta" renk={RENK.altin}
        font="inter" aralik={3} />
      <Ikon t={t} bas={K(1, "missing")} ad="soru" x={925} y={520} boyut={120} zemin={RENK.altin} />
    </>
  );
};

export default S02;
