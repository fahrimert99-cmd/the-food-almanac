// Sahne 4 — kanal adı, sonra küçük hapın yolu.
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [20, 20, 1870], [90, 55, 1760])}>
        <Etiket t={t} bas={K(1, "small pill")} capa={[1147, 810]} konum={[1610, 620]} metin="THAT SMALL PILL" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={gec} metin={MARKA.filigran} x={90} y={500} boyut={76} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what that")} metin="WHAT IT HAS TO" x={90} y={440} boyut={90} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "get through")} metin="GET THROUGH" x={90} y={555} boyut={90} renk={RENK.koyuYesil} />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
