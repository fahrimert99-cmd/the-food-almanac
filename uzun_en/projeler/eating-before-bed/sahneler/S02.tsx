// Sahne 2 — bazıları için yatmadan aç kalmak daha büyük risk.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSkip = K(0, "skipping food");
  const tDanger = K(0, "bigger danger");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [130, 90, 1680])}>
        <Etiket t={t} bas={tSkip} capa={[780, 700]} konum={[330, 650]} metin="BEDTIME FOOD" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "at bedtime")} capa={[1220, 740]} konum={[1540, 560]} metin="GLUCOSE METER" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "some people")} metin="FOR SOME PEOPLE," x={60} y={130} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={tSkip} metin="SKIPPING IT" x={60} y={230} boyut={76} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tDanger} metin="IS RISKIER" x={60} y={330} boyut={76} renk={RENK.mercan} />
      <Ikon t={t} bas={tDanger + 0.2} ad="uyari" x={470} y={330} zemin={RENK.mercan} />
    </>
  );
};

export default S02;
