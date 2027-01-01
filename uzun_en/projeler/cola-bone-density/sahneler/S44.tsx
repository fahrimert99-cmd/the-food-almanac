// Sahne 44 — adil okuma: küçük bir uyarı bayrağı, kanıtlanmış neden değil.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "daily cola")} capa={[770, 800]} konum={[1080, 800]} metin="DAILY COLA HABIT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "warning flag")} capa={[860, 420]} konum={[1060, 640]} metin="SMALL WARNING FLAG" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fair reading")} metin="A FAIR READING" x={1440} y={140} boyut={32} renk={RENK.altin} hiza="orta" font="inter" aralik={8} />
      <Baslik t={t} bas={K(1, "warning")} metin="A FLAG," x={1440} y={255} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "hip bones")} metin="for hip bones in women" x={1440} y={345} hiza="orta" boyut={40} />
      <Baslik t={t} bas={K(1, "not a proven")} metin="NOT A VERDICT" x={1440} y={475} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(1, "proven")} ad="soru" x={1440} y={620} boyut={100} zemin={RENK.lacivert} />
      <Not t={t} bas={K(1, "cause")} metin="not a proven cause" x={1440} y={690} hiza="orta" boyut={40} agirlik={800} />
    </>
  );
};

export default S44;
