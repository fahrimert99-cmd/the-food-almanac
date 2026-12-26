// Sahne 4 — kanal tanıtımı ve ilk soru: domatesi kırmızı yapan ne?
import React from "react";
import { BaslikBlok, Etiket, Kamera, MARKA, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [200, 40, 1720], [220, 70, 1660])}>
        <Etiket t={t} bas={K(1, "red")} capa={[640, 470]} konum={[370, 250]} metin="RED" renk={RENK.mercan} boyut={36} />
      </Kamera>
      <Not t={t} bas={K(0, "The Food Almanac")} metin={MARKA.filigran} x={1620} y={270} boyut={30} hiza="orta" genislik={500} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "what makes")} satirlar={["WHAT MAKES", "A TOMATO", "RED?"]} x={1620} y={390} boyut={92} hiza="orta"
        renkler={[RENK.lacivert, RENK.lacivert, RENK.mercan]} />
    </>
  );
};

export default S04;
