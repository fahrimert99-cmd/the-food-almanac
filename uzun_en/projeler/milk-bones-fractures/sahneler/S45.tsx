// Sahne 45 — az laktozlu süt ürünleri ve süt dışı seçenekler.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Peynirdeki göz benzeri delikleri peynir rengiyle örter
const yama = (x: number, y: number, r: number) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", border: "2px solid #8A6A38",
    background: "radial-gradient(circle at 62% 62%, #F0CB7E 0%, #D9A752 55%, #B9853A 100%)" }} />
);

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = s.cumleler[1].bas - 0.1;
  const a = eout(ilerle(t, K(0, "lower in lactose"), 0.5)) * (1 - ilerle(t, son, 0.3));
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 30, 1800])}>
        {yama(745, 327, 21)}
        {yama(826, 281, 24)}
        <Etiket t={t} bas={K(0, "Yogurt")} bitis={son} capa={[1170, 300]} konum={[1170, 560]} metin="YOGURT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "cheddar")} bitis={son} capa={[300, 300]} konum={[250, 90]} metin="CHEDDAR" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "Swiss")} bitis={son} capa={[700, 240]} konum={[760, 90]} metin="SWISS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "soy milk")} capa={[1520, 420]} konum={[1580, 650]} metin="FORTIFIED SOY MILK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "tofu")} capa={[420, 850]} konum={[470, 610]} metin="CALCIUM-SET TOFU" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "canned fish")} capa={[1420, 870]} konum={[1070, 650]} metin="CANNED FISH WITH BONES" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 640, transform: "translate(-50%, -50%)", opacity: a }}>
        <Hap metin="LOWER IN LACTOSE THAN MILK" renk={RENK.koyuYesil} />
      </div>
      <div style={{ position: "absolute", left: 960, top: 62, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, K(1, "avoid dairy"), 0.4)) }}>
        <Hap metin="IF YOU AVOID DAIRY" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S45;
