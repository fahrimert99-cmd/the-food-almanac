// Sahne 2 — "ama": tanı konmuş kese yoktu; alevlenmede menü değişir.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFlare = K(0, "a flare");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [20, 10, 1880])}>
        <Etiket t={t} bas={K(0, "those men")} bitis={tFlare - 0.1} capa={[1520, 330]} konum={[1640, 660]} metin="THE MEN’S SNACK" renk={RENK.altin} />
        <Etiket t={t} bas={tFlare} capa={[820, 600]} konum={[300, 690]} metin="DURING A FLARE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The catch")} metin="THE CATCH" x={70} y={150} boyut={110} renk={RENK.mercan} />
      <Not t={t} bas={K(0, "didn't start")} metin="No diagnosed pouches at the start" x={76} y={228} boyut={36} agirlik={800} />
      <Baslik t={t} bas={K(0, "changes")} metin="MENU CHANGES" x={76} y={860} boyut={62} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(0, "diagnosed")} ad="soru" x={1780} y={190} zemin={RENK.altin} />
    </>
  );
};

export default S02;
