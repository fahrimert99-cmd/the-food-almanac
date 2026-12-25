// Sahne 6 — süt + kültür: laktoz → laktik asit → koyulaşma ve ekşilik.
import React from "react";
import { BaslikBlok, Etiket, Hap, IkonYol, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1590;
const Balon: React.FC<{ t: number; bas: number; y: number; metin: string; renk: string; x?: number }> = ({ t, bas, y, metin, renk, x = X }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};
const Ok: React.FC<{ t: number; bas: number; y: number }> = ({ t, bas, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: X - 30, top: y - 30, transform: `scale(${sc}) rotate(90deg)`, opacity: al }}>
      <IkonYol ad="ok" boyut={60} renk={RENK.altin} />
    </div>
  );
};

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "warmed")} capa={[300, 640]} konum={[210, 270]} metin="WARM MILK" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "bacteria")} capa={[900, 500]} konum={[1080, 290]} metin="ADD BACTERIA" renk={RENK.yesil} />
        <Parcaciklar t={t} bas={K(0, "bacteria")} kaynak={[860, 260]} hedef={[860, 500]} adet={16} yayilma={60} hedefYayilma={120} kavis={0} renk={RENK.yesil} tohum="bakteri" />
      </Kamera>
      <BaslikBlok t={t} bas={0.15} satirlar={s.meta.baslik!.satirlar} x={1860} y={180} boyut={92} hiza="sag" />
      <Balon t={t} bas={K(1, "milk sugar")} y={440} metin="LACTOSE (MILK SUGAR)" renk={RENK.altin} />
      <Ok t={t} bas={K(1, "into")} y={525} />
      <Balon t={t} bas={K(1, "lactic acid")} y={610} metin="LACTIC ACID" renk={RENK.yesil} />
      <Balon t={t} bas={K(1, "thickens")} y={760} x={1460} metin="THICKER" renk={RENK.lacivert} />
      <Balon t={t} bas={K(1, "tang")} y={760} x={1730} metin="TANGY" renk={RENK.mercan} />
    </>
  );
};

export default S06;
