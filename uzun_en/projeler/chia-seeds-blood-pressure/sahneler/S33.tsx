// Sahne 33 — küçük kayıp; serpmek zayıflatır denemez.
import React from "react";
import { Etiket, Ikon, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        <Etiket t={t} bas={K(1, "sprinkling seeds")} capa={[985, 255]} konum={[1500, 170]} renk={RENK.lacivert} metin="SPRINKLED SEEDS" />
        <Etiket t={t} bas={K(1, "usual meals")} capa={[1270, 620]} konum={[1640, 620]} renk={RENK.lacivert} metin="USUAL MEALS" />
      </Kamera>
      <Liste t={t} x={60} y={180} aralik={84} boyut={32} isaret="nokta" genislik={440}
        ogeler={[
          { bas: K(0, "small loss"), metin: "Small loss", renk: RENK.altin },
          { bas: K(0, "on a diet"), metin: "On a diet", renk: RENK.altin },
          { bas: K(0, "chia as one part"), metin: "Chia: one part", renk: RENK.yesil },
        ]} />
      <Ikon t={t} bas={K(1, "does not show")} ad="carpi" x={1660} y={300} boyut={100} zemin={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "not show") + 0.15} vurgu="NOT SHOWN" not="that sprinkling slims you" x={1660} y={370}
        boyut={52} genislik={380} renk={RENK.mercan} />
    </>
  );
};

export default S33;
