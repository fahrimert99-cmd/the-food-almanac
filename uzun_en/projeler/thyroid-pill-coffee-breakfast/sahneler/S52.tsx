// Sahne 52 — ek ipucu: biotin ve tiroit testi.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(2, "The label") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 50, 1780])}>
        <Etiket t={t} bas={K(1, "hair")} capa={[470, 650]} konum={[220, 190]} metin="HAIR & NAILS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "test results") - 0.25} capa={[700, 880]} konum={[990, 900]} metin="THYROID TEST" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "extra tip")} bitis={K(1, "High") - 0.1} metin="EXTRA TIP" x={1470} y={420} boyut={110} hiza="orta" renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "biotin")} metin="BIOTIN" x={1470} y={240} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "distort")} metin="Can skew thyroid tests" x={1470} y={350} boyut={42} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(2, "two days")} vurgu="2 DAYS" not="stop at least this long before the test (label)" x={1470} y={460} genislik={520} boyut={130} />
      <Not t={t} bas={iki + 0.2} bitis={K(2, "two days")} metin="THE LABEL ADVISES" x={1470} y={520} hiza="orta" genislik={600} agirlik={800} />
      {t > iki && <AdimAkisi t={t} x={1470} y={750} boyut={34} numarali={false} adimlar={[{ bas: K(2, "tell your doctor"), metin: "TELL YOUR DOCTOR", renk: RENK.yesil }]} />}
    </>
  );
};

export default S52;
