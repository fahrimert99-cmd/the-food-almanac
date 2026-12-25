import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, kameraYolu, kelimeZamani } from "../kutuphane";
import type { SP } from "../kutuphane";

// Derlemeler: bir etki var, ama denemeler küçük ve soru açık
const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "But") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <Etiket t={t} bas={K(0, "Pooled reviews")} capa={[360, 500]} konum={[290, 330]} metin="POOLED REVIEWS" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "some effect")} bitis={gec} satirlar={["SOME EFFECT"]} x={90} y={130} boyut={92} renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "especially when")} bitis={gec} metin="especially when pressure starts higher" x={96} y={198} boyut={34} />
      <BaslikBlok t={t} bas={K(1, "small")} satirlar={["SMALL, UNEVEN TRIALS"]} x={90} y={130} boyut={82} />
      <Not t={t} bas={K(1, "Cochrane")} metin="Cochrane: the question is still open" x={96} y={198} boyut={38} agirlik={800} />
      <Ikon t={t} bas={K(1, "still open")} ad="soru" x={1780} y={300} boyut={130} zemin={RENK.altin} />
    </>
  );
};
export default S55;
