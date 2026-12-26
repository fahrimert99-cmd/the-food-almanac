// Sahne 4 — kanal tanıtımı ve elmanın içine geçiş.
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIc = K(1, "Let's");
  const [ilk, ...kalan] = [MARKA.ad.split(" ").slice(0, 2).join(" "), ...MARKA.ad.split(" ").slice(2)];
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 45, 1780])}>
        <Etiket t={t} bas={K(1, "inside")} capa={[850, 535]} konum={[300, 560]} metin="SEEDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "apple")} capa={[1320, 380]} konum={[1660, 300]} metin="PEEL" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={tIc - 0.15} metin={ilk.toUpperCase()} x={90} y={260} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "Almanac")} bitis={tIc - 0.15} metin={kalan.join(" ").toUpperCase()} x={90} y={380} boyut={100} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what's")} metin="WHAT'S" x={90} y={260} boyut={116} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "inside")} metin="INSIDE?" x={90} y={395} boyut={116} renk={RENK.koyuYesil} />
    </>
  );
};

export default S04;
