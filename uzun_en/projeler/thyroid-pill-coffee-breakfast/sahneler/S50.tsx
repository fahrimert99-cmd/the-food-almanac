// Sahne 50 — yatarken doz seçeneği.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDeney = K(2, "Dutch trial");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [30, 16, 1860], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "dosing")} capa={[853, 594]} konum={[330, 690]} metin="BEDTIME PILL" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "bedtime")} satirlar={["BEDTIME", "DOSING"]} x={330} y={250} boyut={104} hiza="orta" />
      <Not t={t} bas={K(0, "ask")} metin="Ask about it" x={330} y={460} boyut={38} hiza="orta" genislik={460} />
      <BaslikBlok t={t} bas={K(1, "same way")} bitis={tDeney - 0.2} satirlar={["SAME WAY,", "EVERY NIGHT"]} x={1600} y={400} boyut={84} hiza="orta" />
      <Not t={t} bas={K(1, "some people")} bitis={tDeney - 0.2} metin="Can work for some people" x={1600} y={600} hiza="orta" genislik={520} />
      <KaynakEtiketi t={t} bas={tDeney} metin="Bolk et al. · Arch Intern Med · 2010" />
      <VurguRozet t={t} bas={K(2, "three months")} vurgu="3 MONTHS" not="each bedtime schedule" x={1600} y={380} genislik={470} />
      <Not t={t} bas={tDeney} metin="THE DUTCH TRIAL" x={1600} y={320} hiza="orta" genislik={520} agirlik={800} />
    </>
  );
};

export default S50;
