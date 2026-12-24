// Sahne 2 — kavanoz ve fıstık kâsesi: aynı yemiş, farklı sonuç.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "Peanut butter")} capa={[520, 520]} konum={[1010, 250]} metin="PEANUT BUTTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Same nut")} capa={[970, 730]} konum={[1420, 900]} metin="PEANUTS" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "no clear link")} x={1550} y={170} vurgu="NO CLEAR LINK" not="for peanut butter itself" boyut={68} genislik={520} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "Same nut")} adim={K(1, "different") - K(1, "Same nut")} satirlar={s.meta.baslik!.satirlar} x={1840} y={520} boyut={104} hiza="sag" />
    </>
  );
};

export default S02;
