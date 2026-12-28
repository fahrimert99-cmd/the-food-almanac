// Sahne 28 — açıklama hâlâ inceleniyor; lif ve lignanlar da rol oynayabilir (mikroskop + tohumlar).
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "trial data")} bitis={b} capa={[840, 290]} konum={[310, 200]} metin="TRIAL DATA" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "test tube")} bitis={b} capa={[470, 760]} konum={[300, 520]} metin="TEST TUBE WORK" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Fiber")} capa={[540, 925]} konum={[200, 700]} metin="FIBER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "lignans")} capa={[1360, 870]} konum={[1710, 640]} metin="LIGNANS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "still")} bitis={b} metin="STILL BEING" x={1850} y={180} boyut={104} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "studied")} bitis={b} metin="STUDIED" x={1850} y={300} boyut={104} hiza="sag" renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "may also")} metin="MAY ALSO" x={1850} y={180} boyut={104} hiza="sag" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "play a part")} metin="play a part" x={1850} y={255} boyut={48} hiza="sag" />
    </>
  );
};

export default S28;
