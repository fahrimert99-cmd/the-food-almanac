// Sahne 51 — adım 2: hazırlamadan hemen önce yıka; yumuşaklar ovulur, sertler fırçalanır.
import React from "react";
import {
  BaslikBlok, Etiket, Kamera, RENK, KaynakEtiketi, SP, kameraYolu, kelimeZamani,
} from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1760])}>
        <Etiket t={t} bas={K(2, "soft items")} renk={RENK.lacivert} capa={[720, 440]} konum={[330, 370]} metin="SOFT: RUB" />
        <Etiket t={t} bas={K(2, "running water")} renk={RENK.lacivert} capa={[975, 390]} konum={[780, 190]} metin="RUNNING WATER" />
        <Etiket t={t} bas={K(2, "brush")} renk={RENK.lacivert} capa={[1360, 800]} konum={[1600, 640]} metin="FIRM: BRUSH" />
      </Kamera>
      <KaynakEtiketi t={t} metin="STEP 2" />
      <BaslikBlok t={t} bas={K(1, "just before")} satirlar={["JUST BEFORE", "YOU EAT"]} x={70} y={600} boyut={68}
        bitis={K(2, "rub") - 0.1} />
    </>
  );
};

export default S51;
