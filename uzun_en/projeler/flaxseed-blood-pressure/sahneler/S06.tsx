// Sahne 6 — alfa linolenik asit: bitkisel omega 3.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPlant = K(1, "plant form");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(0, "fat")} capa={[660, 830]} konum={[1020, 790]} metin="THE FAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "flaxseed")} capa={[240, 910]} konum={[210, 690]} metin="FLAXSEED" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "alpha")} bitis={tPlant - 0.2} satirlar={["ALPHA LINOLENIC", "ACID"]} x={1330} y={380} boyut={106} hiza="orta" />
      <BaslikBlok t={t} bas={tPlant} satirlar={["PLANT", "OMEGA 3"]} x={1330} y={340} boyut={150} hiza="orta" />
      <Not t={t} bas={K(1, "well known")} metin="flaxseed is well known for supplying it" x={1330} y={600} boyut={36} hiza="orta" genislik={800} />
    </>
  );
};

export default S06;
