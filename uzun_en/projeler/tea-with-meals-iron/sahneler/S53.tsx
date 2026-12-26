// Sahne 53 — kapanış düşüncesi: mesele içip içmemek değil, ne zaman.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const soru = K(2, "For most");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1800])}>
        <Etiket t={t} bas={K(1, "tea")} capa={[1215, 440]} konum={[900, 290]} metin="TEA OR COFFEE" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "One")} bitis={soru - 0.2} metin="ONE LAST THOUGHT" x={110} y={380} boyut={38} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "real pleasure")} bitis={soru - 0.2} satirlar={["A REAL", "PLEASURE"]} x={106} y={520} boyut={110} />

      <Not t={t} bas={K(2, "not whether")} metin="Not whether to drink it," x={110} y={400} boyut={46} agirlik={800} />
      <BaslikBlok t={t} bas={K(2, "but simply")} satirlar={["BUT SIMPLY"]} x={106} y={555} boyut={120} />
      <BaslikBlok t={t} bas={K(2, "when")} satirlar={["WHEN"]} x={106} y={705} boyut={150} renkler={[RENK.koyuYesil]} />
      <Ikon t={t} bas={K(2, "when")} ad="saat" x={530} y={705} boyut={120} zemin={RENK.altin} />
    </>
  );
};

export default S53;
