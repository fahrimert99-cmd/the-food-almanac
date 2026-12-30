// Sahne 41 — reduced sodium: büyüteç altında iki kap
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tC = K(2, "Compare");
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "comparable food")} capa={[380, 660]} konum={[380, 870]} metin="COMPARABLE FOOD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "25 percent")} capa={[1470, 660]} konum={[1470, 870]} metin="REDUCED SODIUM" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Reduced sodium")} metin="REDUCED SODIUM" x={960} y={120} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "25 percent")} vurgu="25%" not="at least this much less" x={1530} y={200} genislik={420} boyut={100} />
      <VurguRozet t={t} bas={K(1, "fairly salty")} vurgu="STILL SALTY?" not="it can be" x={390} y={210} genislik={460} boyut={68} renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "milligrams")} metin="mg" x={960} y={415} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={tC} metin="COMPARE" x={960} y={300} hiza="orta" genislik={300} boyut={36} agirlik={800} renk={RENK.lacivert} />
    </>
  );
};

export default S41;
