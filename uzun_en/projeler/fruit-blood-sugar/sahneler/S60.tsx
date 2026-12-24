// Sahne 60 — bütün meyve ile meyve suyu: kâse solda, bardak ortada, başlık sağda.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "links, not proof"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/60" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(0, "blueberries")} capa={[220, 460]} konum={[230, 250]} metin="BLUEBERRIES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "grapes")} capa={[620, 350]} konum={[640, 110]} metin="GRAPES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "apples")} capa={[900, 440]} konum={[1080, 240]} metin="APPLES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "fruit juice")} capa={[1080, 750]} konum={[1310, 640]} metin="FRUIT JUICE" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={440} />
      <BaslikBlok t={t} bas={0.4} satirlar={b.satirlar} x={1860} y={250} boyut={110} hiza="sag" />
      <Not t={t} bas={K(0, "lower diabetes")} metin="Whole fruits: lower risk" x={1860} y={460} hiza="sag" boyut={40} renk={RENK.koyuYesil} agirlik={800} />
      <Not t={t} bas={K(0, "higher risk")} metin="Juice: higher risk" x={1860} y={530} hiza="sag" boyut={40} renk={RENK.mercan} agirlik={800} />
      <div style={{ position: "absolute", right: 60, top: 740, transform: `scale(${sc})`, opacity: al }}>
        <Hap metin="LINKS, NOT PROOF" renk={RENK.altin} boyut={34} />
      </div>
    </>
  );
};

export default S60;
