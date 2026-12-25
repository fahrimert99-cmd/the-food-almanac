// Sahne 10 — patates yüksek puan alır, ama ölçüm kısa süreli tek porsiyon testidir.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYil = K(2, "not tell");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 30, 1800])}>
        <Etiket t={t} bas={K(1, "test portion")} capa={[830, 640]} konum={[420, 500]} metin="TEST PORTION" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "its own")} capa={[560, 850]} konum={[260, 915]} metin="EATEN ALONE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "couple")} capa={[1350, 290]} konum={[1665, 700]} metin="A COUPLE OF HOURS" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "high")} vurgu="HIGH" not="potatoes on the glycemic index" x={430} y={140} genislik={500}
        renk={RENK.mercan} bitis={tYil - 0.2} />
      <Baslik t={t} bas={tYil} metin="IT DOESN’T TELL YOU" x={120} y={190} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "over years") - 0.05} metin="OVER YEARS" x={116} y={315} boyut={130} renk={RENK.mercan} />
      <Ikon t={t} bas={K(2, "years")} ad="soru" x={740} y={315} boyut={110} zemin={RENK.altin} />
    </>
  );
};

export default S10;
