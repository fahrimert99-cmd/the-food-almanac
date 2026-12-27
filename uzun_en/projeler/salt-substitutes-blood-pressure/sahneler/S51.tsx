// Sahne 51 — tuzluğun ötesi: paketli gıdalardaki sodyum.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFda = K(2, "The Food and Drug");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "shaker")} bitis={tFda} capa={[1330, 410]} konum={[1570, 330]} metin="THE SHAKER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "bread")} capa={[600, 380]} konum={[310, 260]} metin="BREAD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "soup")} capa={[960, 330]} konum={[1150, 190]} metin="SOUP" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "deli meat")} capa={[780, 490]} konum={[330, 440]} metin="DELI MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "frozen meals")} capa={[1340, 790]} konum={[1640, 880]} metin="FROZEN MEALS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "look beyond")} metin="LOOK BEYOND THE SHAKER" x={70} y={90} boyut={66} renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} bas={tFda} metin="U.S. Food and Drug Administration" y={880} />
      <VurguRozet t={t} bas={K(2, "over 70")} vurgu="70%+" not="of our sodium: packaged and prepared food" x={1680} y={270} genislik={360} />
    </>
  );
};

export default S51;
