// Sahne 13 — yaşla susuzluk hissi zayıflar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1780])}>
        <Etiket t={t} bas={K(1, "water as well")} capa={[870, 710]} konum={[1290, 900]} metin="WATER" renk={RENK.yesil} />
      </Kamera>
      <Not t={t} bas={K(0, "more important")} bitis={c[1].bas - 0.2} metin="MORE IMPORTANT WITH AGE" x={1500} y={420} hiza="orta"
        boyut={40} agirlik={800} genislik={700} />
      <BaslikBlok t={t} bas={K(1, "Thirst")} satirlar={s.meta.baslik!.satirlar} x={1260} y={220} boyut={130} />
      <Liste t={t} x={1210} y={490} aralik={100} boyut={34} isaret="nokta" genislik={680} ogeler={[
        { bas: K(1, "kidneys"), metin: "KIDNEYS HOLD LESS", renk: RENK.altin },
        { bas: K(1, "medicines"), metin: "SOME MEDICINES", renk: RENK.altin },
        { bas: K(1, "fluid loss"), metin: "MORE FLUID LOSS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S13;
