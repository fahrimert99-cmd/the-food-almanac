import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 43 — kılavuz: öğün başına en çok 10 g eklenmiş şeker; sade yoğurtta yok.
const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [50, 25, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "Plain yogurt")} capa={[640, 610]} konum={[280, 730]} metin="PLAIN: NONE ADDED" renk={RENK.koyuYesil} boyut={32} />
        <Etiket t={t} bas={K(2, "milk's own")} capa={[1300, 330]} konum={[1700, 660]} metin="MILK'S OWN SUGAR" renk={RENK.lacivert} boyut={30} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Dietary Guidelines")} metin="Dietary Guidelines for Americans · 2025–2030" />
      <VurguRozet t={t} bas={K(0, "10 grams")} vurgu="10 g" not="added sugar · max per meal" x={290} y={240} genislik={430} />
    </>
  );
};

export default S43;
