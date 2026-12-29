// Sahne 10 — glisin: et suyu tek kaynak değil.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOwn = K(0, "make on its own"), tBr = K(1, "broth"), tOnly = K(1, "not the only one");
  const tF = K(2, "Fish"), tY = K(2, "eggs"), tB = K(2, "beans"), tD = K(2, "dairy"), tH = K(2, "same supply");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [0, 0, 1920])}>
        <Etiket t={t} bas={tBr} capa={[960, 420]} konum={[1330, 250]} renk={RENK.altin} metin="ONE SOURCE" />
        <Etiket t={t} bas={tF} capa={[470, 580]} konum={[310, 370]} renk={RENK.altin} metin="FISH" />
        <Etiket t={t} bas={tY} capa={[760, 850]} konum={[350, 910]} renk={RENK.altin} metin="EGGS" />
        <Etiket t={t} bas={tB} capa={[1230, 700]} konum={[1620, 880]} renk={RENK.altin} metin="BEANS" />
        <Etiket t={t} bas={tD} capa={[1500, 620]} konum={[1650, 380]} renk={RENK.altin} metin="DAIRY" />
      </Kamera>
      <Baslik t={t} bas={0.3} metin="GLYCINE" x={70} y={170} boyut={104} renk={RENK.lacivert} bitis={tH - 0.2} />
      <Not t={t} bas={tOwn - 0.05} metin="Your body can also make it" x={74} y={232} boyut={36} agirlik={800} bitis={tH - 0.2} />
      <Not t={t} bas={tOnly} metin="Broth: not the only one" x={74} y={286} boyut={32} bitis={tH - 0.2} />
      <Baslik t={t} bas={tH} metin="SAME SUPPLY" x={70} y={180} boyut={96} renk={RENK.lacivert} />
      <Not t={t} bas={tH + 0.15} metin="Fish · eggs · beans · meat · dairy" x={74} y={248} boyut={34} agirlik={800} />
    </>
  );
};

export default S10;
