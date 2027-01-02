// Sahne 20 — sağlık etkisi bilinmiyor.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tSoru = K(0, "inside a person"), tAz = K(1, "very little");
  return (
    <>
      {/* pencere görselin beyaz sol/üst kenarını dışarıda bırakır */}
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [48, 26, 1860], [56, 34, 1800])}>
        <div style={{ position: "absolute", left: 860, top: 0, width: 110, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 92%)` }} />
      </Kamera>
      <Ikon t={t} bas={0.1} ad="soru" x={1440} y={210} boyut={150} zemin={RENK.altin} />
      <Not t={t} bas={tSoru} bitis={tAz - 0.1} metin="Inside a person?" x={1440} y={340} boyut={56} hiza="orta" agirlik={800} />
      <BaslikBlok t={t} bas={tAz} satirlar={b.satirlar} x={1440} y={390} boyut={104} hiza="orta" />
      <Liste t={t} x={1070} y={650} aralik={110} boyut={36} isaret="carpi" genislik={800} ogeler={[
        { bas: K(2, "Neither study"), metin: "Neither study measured health effects", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1070} y={760} boyut={36} isaret="nokta" genislik={800} ogeler={[
        { bas: K(2, "implications"), metin: "Jelly study: implications unclear", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S20;
