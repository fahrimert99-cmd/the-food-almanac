// Sahne 9 — durulama her yere ulaşamaz: elmanın içi ve kabartma soda ipucu.
import React from "react";
import { Etiket, Kamera, Not, Baslik, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRinse = K(0, "no rinse"), tSoak = K(0, "already soaked");
  const tSoda = K(1, "baking soda soak");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [90, 50, 1760])}>
        <Etiket t={t} bas={tRinse} metin="NO RINSE REACHES ALL" capa={[520, 420]} konum={[320, 240]} renk={RENK.lacivert} />
        <Etiket t={t} bas={tSoak} metin="ALREADY SOAKED IN" capa={[1120, 590]} konum={[1480, 420]} renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(1, "Later")} metin="COMING LATER" x={1860} y={200} boyut={76} renk={RENK.lacivert} hiza="sag" />
      <Not t={t} bas={tSoda} metin="the famous baking soda soak" x={1860} y={265} hiza="sag" genislik={640} />
    </>
  );
};

export default S09;
