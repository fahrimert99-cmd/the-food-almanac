// Sahne 10 — şekil meselesi: öğütünce kaşığa daha çok sığar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [10, 10, 1900], [80, 50, 1760])}>
        <Etiket t={t} bas={K(1, "Grind")} bitis={son} capa={[890, 560]} konum={[420, 590]} metin="GROUND FINE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "holds more")} bitis={son} capa={[850, 750]} konum={[380, 830]} metin="MORE PER SPOON" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "shape")} bitis={son} satirlar={["IT'S THE", "SHAPE"]} x={90} y={230} boyut={108} />
      <Not t={t} bas={K(0, "not a healthier")} bitis={son} metin="not a healthier kind of salt" x={94} y={425} boyut={34} />
      <BaslikBlok t={t} bas={K(2, "two brands")} satirlar={["TWO BRANDS"]} x={90} y={330} boyut={92} />
      <Not t={t} bas={K(2, "kosher salt")} metin="kosher salt or sea salt" x={94} y={410} boyut={36} />
      <BaslikBlok t={t} bas={K(2, "behave differently")} satirlar={["CAN BEHAVE", "DIFFERENTLY"]} x={90} y={580} boyut={82}
        renkler={[RENK.koyuYesil, RENK.koyuYesil]} />
      <Not t={t} bas={K(2, "same recipe")} metin="in the same recipe" x={94} y={750} boyut={36} />
    </>
  );
};

export default S10;
