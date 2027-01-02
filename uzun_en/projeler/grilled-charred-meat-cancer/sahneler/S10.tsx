// Sahne 10 — alevlenme iki iş yapar; tadılamayan bileşikler.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAlev = K(0, "flare-up"), tIki = K(0, "two things"), tIsi = K(0, "overheating"), tKap = K(0, "coating");
  const son1 = c[1].bas - 0.15, son2 = c[2].bas - 0.15;
  const tGor = K(2, "see"), tTat = K(2, "taste");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 50, 1740])}>
        <Etiket t={t} bas={tAlev} bitis={son1} capa={[1190, 260]} konum={[1590, 260]} metin="FLARE-UP" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "compounds")} capa={[1240, 650]} konum={[1560, 760]} metin="THESE COMPOUNDS" renk={RENK.altin} />
        <Parcaciklar t={t} bas={tKap} kaynak={[960, 850]} hedef={[960, 590]} adet={55} aralik={0.11} omur={1.7}
          kavis={-200} renk="#77736E" boyut={9} yayilma={650} hedefYayilma={420} tohum="d10" />
      </Kamera>
      <div style={{ opacity: sol(t, son1) }}>
        <Baslik renk={RENK.lacivert} t={t} bas={tIki} metin="TWO THINGS" x={70} y={230} boyut={76} />
        <Liste t={t} x={70} y={300} boyut={38} aralik={92} genislik={500} ogeler={[
          { bas: tIsi, metin: "OVERHEATING", renk: RENK.mercan },
          { bas: tKap, metin: "SMOKE COATING", renk: RENK.lacivert },
        ]} />
      </div>
      <Baslik renk={RENK.lacivert} t={t} bas={c[1].bas} bitis={son2} metin="SMOKED MEATS" x={70} y={300} boyut={72} />
      <Not t={t} bas={K(1, "PAHs")} bitis={son2} metin="can pick up PAHs too" x={74} y={365} boyut={42} />
      <Baslik renk={RENK.lacivert} t={t} bas={tGor} metin="NOT SEEN" x={260} y={300} boyut={76} hiza="orta" />
      <Ikon t={t} bas={tGor} ad="carpi" x={260} y={430} zemin={RENK.mercan} />
      <Baslik t={t} bas={tTat} metin="NOT TASTED" x={1660} y={300} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={tTat} ad="carpi" x={1660} y={430} zemin={RENK.mercan} />
    </>
  );
};
export default S10;
