// Sahne 32 — Yöntem 1: buzdolabı (sağda boş kâğıt, solda alt raftaki et).
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 28, 1840])}>
        <Etiket t={t} bas={K(1, "meat stays")} capa={[740, 760]} konum={[1140, 860]} metin="THAWING MEAT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "refrigerator") - 0.2} satirlar={s.meta.baslik!.satirlar} x={1840} y={220} boyut={112} hiza="sag" />
      <Liste t={t} x={1310} y={470} aralik={110} boyut={36} isaret="onay" genislik={580} ogeler={[
        { bas: K(1, "hands-off"), metin: "MOST HANDS-OFF" },
        { bas: K(1, "safe,"), metin: "SAFE TEMPERATURE" },
        { bas: K(1, "whole time"), metin: "THE WHOLE TIME" },
      ]} />
    </>
  );
};

export default S32;
