// Sahne 41 — 2026 ABD beslenme rehberi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "olive oil")} capa={[480, 420]} konum={[190, 290]} metin="OLIVE OIL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "butter")} capa={[340, 720]} konum={[160, 525]} metin="BUTTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "beef tallow")} capa={[740, 690]} konum={[960, 520]} metin="BEEF TALLOW" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Dietary Guidelines")} satirlar={s.meta.baslik!.satirlar} x={1500} y={230} boyut={100} hiza="orta" />
      <Not t={t} bas={K(0, "January 2026")} metin="Released January 2026" x={1500} y={405} hiza="orta" boyut={36} />
      <Not t={t} bas={K(1, "still say")} metin="But they still say:" x={1500} y={520} hiza="orta" boyut={38} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "under 10")} vurgu="<10%" not="of daily calories from saturated fat" x={1500} y={595}
        genislik={600} boyut={140} />
    </>
  );
};

export default S41;
