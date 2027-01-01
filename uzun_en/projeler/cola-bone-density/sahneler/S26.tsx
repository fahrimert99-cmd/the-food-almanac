// Sahne 26 — kafeinli/kafeinsiz, fosforik ve sitrik asit
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tF = K(1, "phosphoric");
  return (
    <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1740])}>
      <Etiket t={t} bas={K(0, "caffeine")} bitis={tF - 0.5} capa={[660, 420]} konum={[330, 330]} metin="CAFFEINE" renk={RENK.mercan} boyut={32} />
      <Etiket t={t} bas={K(0, "some did not")} bitis={tF - 0.5} capa={[1230, 560]} konum={[1500, 320]} metin="NO CAFFEINE" renk={RENK.yesil} boyut={32} />
      <Etiket t={t} bas={tF} capa={[660, 520]} konum={[340, 430]} metin="PHOSPHORIC ACID" renk={RENK.altin} boyut={32} />
      <Etiket t={t} bas={K(1, "citric")} capa={[1220, 600]} konum={[1500, 330]} metin="CITRIC ACID" renk={RENK.altin} boyut={32} />
      <Etiket t={t} bas={K(1, "lemons")} capa={[1040, 800]} konum={[350, 800]} metin="FOUND IN LEMONS" renk={RENK.yesil} boyut={28} />
    </Kamera>
  );
};

export default S26;
