// Sahne 57 — yerine koymak: daha büyük kazanç; uzun vadeli veri kanıt değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1780])}>
        <Etiket t={t} bas={K(1, "butter")} capa={[90, 170]} konum={[520, 75]} metin="BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "processed meat")} capa={[480, 270]} konum={[860, 320]} metin="PROCESSED MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "avocado")} capa={[800, 560]} konum={[1210, 660]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "controlled diet")} satirlar={["SWAP IT:"]} x={1530} y={190} boyut={104} hiza="orta" />
      <BaslikBlok t={t} bas={K(0, "larger")} satirlar={["BIGGER GAIN"]} x={1530} y={306} boyut={104} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "cut saturated fat")} bitis={cik} metin="Controlled diet, less saturated fat" x={1530} y={390} hiza="orta" genislik={640} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "lower heart risk")} vurgu="LOWER RISK" not="Heart · long-term data link" x={1600} y={420} genislik={500} boyut={80} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "isn't proof")} vurgu="NOT PROOF" x={1600} y={760} genislik={440} boyut={76} renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "isn't proof")} ad="uyari" x={1325} y={822} boyut={84} zemin={RENK.mercan} />
    </>
  );
};

export default S57;
