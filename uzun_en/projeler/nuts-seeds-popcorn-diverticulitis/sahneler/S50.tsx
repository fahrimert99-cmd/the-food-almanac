// Sahne 50.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, ANTON, pop, Baslik, Not, Ikon } from "../kutuphane";

// adım numarası rozeti
const Adim: React.FC<{ t: number; n: number; x: number; y: number }> = ({ t, n, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 96, height: 96, borderRadius: "50%", background: RENK.altin, color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, transform: `scale(${sc})`,
      opacity: al, border: `4px solid ${RENK.kagitAcik}`, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{n}</div>
  );
};

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRisk = K(3, "choking");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 40, 1880], [40, 70, 1790])}>
        <Etiket t={t} bas={K(2, "nut butter")} capa={[370, 420]} konum={[240, 260]} metin="NUT BUTTER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "ground seeds")} capa={[805, 340]} konum={[900, 200]} metin="GROUND SEEDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "raspberries")} capa={[890, 760]} konum={[1210, 880]} metin="RIPE RASPBERRIES" renk={RENK.mercan} />
      </Kamera>
      <Adim t={t} n={5} x={1180} y={130} />
      <Baslik t={t} bas={K(1, "Think")} metin="SOFTER" x={1180} y={310} boyut={116} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "Think") + 0.2} metin="OPTIONS" x={1180} y={440} boyut={116} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "teeth")} metin="Teeth and swallowing" x={1184} y={530} boyut={38} agirlik={800} />
      <Ikon t={t} bas={tRisk} ad="uyari" x={1230} y={650} boyut={88} zemin={RENK.mercan} />
      <Baslik t={t} bas={tRisk} metin="CHOKING RISK" x={1296} y={650} boyut={60} renk={RENK.mercan} />
      <Not t={t} bas={K(3, "for some")} metin="Whole nuts and popcorn, for some people" x={1184} y={715} boyut={30} />
    </>
  );
};

export default S50;
