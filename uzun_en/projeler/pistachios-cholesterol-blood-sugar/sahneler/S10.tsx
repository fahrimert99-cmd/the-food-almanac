// Sahne 10 — terazi: ikinci kısmı aklında tut.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 30, 1760])}>
        <Etiket t={t} bas={K(0, "second part")} capa={[1350, 620]} konum={[1580, 800]} metin="THE SECOND PART" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "eat them")} capa={[390, 610]} konum={[360, 850]} metin="HOW TO EAT THEM" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Keep")} bitis={K(1, "again") - 0.2} satirlar={["KEEP IT", "IN MIND"]} x={60} y={130} boyut={84} />
      <Not t={t} bas={K(1, "again")} metin="It matters again later" x={60} y={120} boyut={40} />
    </>
  );
};
export default S10;
