// Sahne 3: peynir tahtası; ne kadar ve hangisi.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "how much")} capa={[566, 735]} konum={[900, 870]} metin="HOW MUCH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "which")} capa={[860, 470]} konum={[950, 220]} metin="WHICH KIND" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "how much")} satirlar={["HOW MUCH?"]} x={1500} y={390} boyut={120} hiza="orta" />
      <BaslikBlok t={t} bas={K(0, "which")} satirlar={["WHICH KIND?"]} x={1500} y={540} boyut={120} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Ikon t={t} bas={K(0, "kind")} ad="soru" x={1500} y={720} boyut={120} zemin={RENK.altin} />
    </>
  );
};

export default S03;
