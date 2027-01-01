// Sahne 40
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDz = K(1, "danger zone"), tC = K(2, "counter problem"), tS = K(3, "Cold water");
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 45, 1760])}>
        <Ikon t={t} bas={K(0, "hot water")} ad="carpi" x={330} y={390} boyut={150} zemin={RENK.mercan} bitis={tS} />
        <Etiket t={t} bas={K(1, "outside of the meat")} bitis={tC} capa={[765, 745]} konum={[330, 855]} metin="OUTSIDE WARMS" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "inside is still")} bitis={tC} capa={[950, 715]} konum={[1580, 335]} metin="INSIDE LAGS" renk={RENK.lacivert} boyut={32} />
        <Ikon t={t} bas={K(3, "does the job")} ad="onay" x={1140} y={850} boyut={120} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Never")} bitis={tDz - 0.2} metin="NO HOT WATER" x={1860} y={200} boyut={92} renk={RENK.mercan} hiza="sag" />
      <Baslik t={t} bas={tDz} bitis={tC - 0.2} metin="DANGER ZONE" x={1860} y={200} boyut={100} renk={RENK.mercan} hiza="sag" />
      <Baslik t={t} bas={tC} bitis={tS - 0.2} metin="COUNTER PROBLEM," x={1860} y={180} boyut={68} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(2, "only faster")} bitis={tS - 0.2} metin="ONLY FASTER" x={1860} y={285} boyut={92} renk={RENK.mercan} hiza="sag" />
      <Baslik t={t} bas={tS} metin="COLD WATER" x={1860} y={200} boyut={100} renk={RENK.koyuYesil} hiza="sag" />
      <Not t={t} bas={K(3, "feels slow")} metin="feels slow at first," x={1860} y={270} hiza="sag" boyut={40} />
      <Not t={t} bas={K(3, "does the job")} metin="but it does the job" x={1860} y={325} hiza="sag" boyut={40} agirlik={800} />
    </>
  );
};

export default S40;
