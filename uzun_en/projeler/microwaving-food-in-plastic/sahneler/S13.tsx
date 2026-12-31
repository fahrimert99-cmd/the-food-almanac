import React from "react";
import { BaslikBlok, Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Kaptan gıdaya geçiş
const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGec = K(0, "move from");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 35, 1800])}>
        <Parcaciklar t={t} bas={tGec} kaynak={[290, 650]} hedef={[450, 620]} yayilma={20} hedefYayilma={130} kavis={-60} adet={45} renk={RENK.mercan} tohum="a" />
        <Parcaciklar t={t} bas={tGec + 0.05} kaynak={[775, 700]} hedef={[620, 640]} yayilma={20} hedefYayilma={130} kavis={-60} adet={45} renk={RENK.mercan} tohum="b" />
        <Etiket t={t} bas={K(0, "the plastic")} capa={[785, 500]} konum={[1100, 500]} metin="THE CONTAINER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "into food")} capa={[660, 760]} konum={[1100, 660]} metin="INTO THE FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "temperatures")} capa={[530, 800]} konum={[1200, 850]} metin="NORMAL-USE TEMPERATURE" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "chemicals")} satirlar={s.meta.baslik!.satirlar} x={1450} y={190} boyut={116} hiza="orta" />
    </>
  );
};

export default S13;
