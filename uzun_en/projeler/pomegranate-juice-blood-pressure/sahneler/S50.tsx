// Sahne 50 — Üç: ekleme, yerine koy. Sağ üstteki kesik ikinci bardak kâğıt yamayla örtülür.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <div style={{ position: "absolute", left: 960, top: -260, width: 1280, height: 720,
          background: `radial-gradient(closest-side, ${kagit(1)} 0%, ${kagit(1)} 80%, ${kagit(0)} 100%)` }} />
        <div style={{ position: "absolute", left: 1300, top: 0, width: 620, height: 340, background: kagit(1),
          WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent)" }} />
        <Etiket t={t} bas={K(2, "replace")} capa={[800, 600]} konum={[420, 760]} metin="IN ITS PLACE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Three")} metin="STEP 3 OF 5" x={100} y={190} boyut={28} font="inter" aralik={6} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "Swap")} metin="SWAP," x={96} y={300} boyut={124} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "don't add")} metin="DON'T ADD" x={96} y={440} boyut={104} renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "another sweet drink")} metin="INSTEAD OF:" x={1400} y={250} boyut={28} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1400} y={310} aralik={84} boyut={36} genislik={480} isaret="carpi" ogeler={[
        { bas: K(2, "sweet drink"), metin: "A sweet drink", renk: RENK.mercan },
        { bas: K(2, "dessert"), metin: "A dessert", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(2, "daily sugar")} metin="Keep daily sugar and calories from creeping up" x={1400} y={500} genislik={440} boyut={34} />
      <Ikon t={t} bas={K(3, "diabetes")} ad="soru" x={1440} y={750} boyut={80} zemin={RENK.altin} />
      <Not t={t} bas={K(3, "diabetes")} metin="DIABETES?" x={1500} y={705} boyut={40} agirlik={800} />
      <Not t={t} bas={K(3, "ask how")} metin="Ask how to fit it in" x={1500} y={760} boyut={30} />
    </>
  );
};

export default S50;
