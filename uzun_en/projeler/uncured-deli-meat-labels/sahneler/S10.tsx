// Sahne 10 — markalar farklı: terazi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(0, "less"), tCok = K(0, "more"), tKelime = K(1, "The word");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "uncured package")} capa={[520, 620]} konum={[300, 900]} metin="ONE UNCURED PACKAGE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "cured package")} capa={[1400, 620]} konum={[1610, 900]} metin="ONE CURED PACKAGE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Brands")} satirlar={["BRANDS", "DIFFER"]} x={80} y={165} boyut={92} />
      <VurguRozet t={t} bas={tAz} bitis={K(0, "another") - 0.1} vurgu="LESS" not="may hold" x={185} y={400} genislik={270} boyut={80} />
      <VurguRozet t={t} bas={tCok} vurgu="MORE" not="another may hold" x={185} y={400} genislik={270} boyut={80} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={tKelime} satirlar={["“UNCURED” ALONE", "CAN’T TELL YOU"]} x={1860} y={170} boyut={68} hiza="sag" />
    </>
  );
};

export default S10;
