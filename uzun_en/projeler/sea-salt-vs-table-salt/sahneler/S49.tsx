// Sahne 49: 1. adım — sevdiğin tuz, yine tuz sayılır.
import React from "react";
import { AltSis, Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tQ = K(2, "A quarter teaspoon");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(2, "fine table salt")} capa={[1210, 560]} konum={[1630, 500]} metin="TABLE SALT" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "pink one")} capa={[830, 520]} konum={[450, 450]} metin="PINK SALT" renk={RENK.mercan} />
        <Etiket t={t} bas={tQ} capa={[590, 740]} konum={[240, 580]} metin="¼ TEASPOON" renk={RENK.altin} />
      </Kamera>
      <AltSis a={0.6} />
      <Baslik t={t} bas={0.05} metin="STEP 1" x={70} y={180} boyut={34} renk={RENK.altin} font="inter" aralik={7} />
      <Baslik t={t} bas={K(1, "you enjoy")} metin="ENJOY IT," x={66} y={260} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "count it")} metin="COUNT IT" x={66} y={358} boyut={84} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "600")} vurgu="≈ 600 mg" not="sodium in ¼ tsp fine table salt" x={1660} y={640} genislik={420} boyut={88} />
    </>
  );
};

export default S49;
