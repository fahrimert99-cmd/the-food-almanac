// Sahne 19 — alt sayı: terazi dengede (plasebodan net fark yok); ana etki üst sayıda.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(1, "Its change") + 0.1} capa={[280, 640]} konum={[230, 260]} metin="HIBISCUS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "placebo")} capa={[920, 620]} konum={[1010, 410]} metin="PLACEBO" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "bottom number")} satirlar={b?.satirlar ?? []} x={1540} y={200} boyut={116} hiza="orta" />
      <Not t={t} bas={K(1, "not clearly")} metin={b?.not ?? ""} x={1540} y={420} boyut={36} hiza="orta" genislik={700} agirlik={800} />
      <VurguRozet t={t} bas={K(2, "top number")} vurgu="TOP NUMBER" not="the main effect in this trial" x={1540} y={520} genislik={560} boyut={76} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(3, "Keep")} ad="uyari" x={1540} y={750} boyut={84} zemin={RENK.altin} />
      <Not t={t} bas={K(3, "concern")} metin="Concerned about the bottom number? Keep this in mind." x={1540} y={810} boyut={32} hiza="orta" genislik={640} />
    </>
  );
};

export default S19;
