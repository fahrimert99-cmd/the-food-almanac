// Sahne 2 — kutudan dökülen fasulye; solda "musluktan önce", sağda "sebzelerde daha az".
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 14, 1870])}>
        <Etiket t={t} bas={K(0, "turned on")} bitis={K(1, "And some")} capa={[950, 640]} konum={[1540, 620]} metin="NO TAP YET" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "most")} metin="MOST OF THAT DROP" x={80} y={300} boyut={34} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "before")} satirlar={["BEFORE", "THE TAP"]} x={76} y={430} boyut={120} />
      <Not t={t} bas={K(1, "some vegetables")} metin="SOME VEGETABLES" x={1840} y={300} boyut={34} agirlik={800} renk={RENK.altin} hiza="sag" />
      <BaslikBlok t={t} bas={K(1, "far less")} satirlar={["FAR", "LESS"]} x={1840} y={430} boyut={120} hiza="sag"
        renkler={[RENK.lacivert, RENK.mercan]} />
    </>
  );
};

export default S02;
