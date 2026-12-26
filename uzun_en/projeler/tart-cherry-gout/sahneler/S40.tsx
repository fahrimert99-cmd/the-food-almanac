// Sahne 40 — üst tansiyon ve LDL; alt tansiyon farksız; küçük grup.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const t1 = c[1].bas - 0.2, t2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1810])}>
        <Etiket t={t} bas={K(0, "cherry group")} metin="TART CHERRY" capa={[890, 830]} konum={[1140, 700]} renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Top")} bitis={t1} satirlar={b.satirlar} x={1540} y={220} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "141")} bitis={t1} vurgu={b.vurgu!} not={b.not} x={1540} y={310} genislik={500} />
      <VurguRozet t={t} bas={K(0, "LDL")} bitis={t1} vurgu="LDL ↓" not="lower than with the comparison drink" x={1540} y={570}
        genislik={500} renk={RENK.koyuYesil} boyut={90} />
      <BaslikBlok t={t} bas={K(1, "bottom")} bitis={t2} satirlar={["BOTTOM", "NUMBER"]} x={1540} y={330} boyut={110} hiza="orta" />
      <Not t={t} bas={K(1, "not clearly")} bitis={t2} metin="NO CLEAR CHANGE" x={1540} y={580} hiza="orta" genislik={700} boyut={46} agirlik={800} />
      <BaslikBlok t={t} bas={K(2, "small group")} satirlar={["SMALL GROUP"]} x={1540} y={300} boyut={104} hiza="orta" />
      <Ikon t={t} bas={K(2, "early signal")} ad="soru" x={1540} y={450} boyut={110} zemin={RENK.altin} />
      <Not t={t} bas={K(2, "early signal")} metin="EARLY SIGNAL" x={1540} y={540} hiza="orta" genislik={700} boyut={50} agirlik={800} />
      <Not t={t} bas={K(2, "not a settled")} metin="not a settled fact" x={1540} y={620} hiza="orta" genislik={700} boyut={36} />
    </>
  );
};

export default S40;
