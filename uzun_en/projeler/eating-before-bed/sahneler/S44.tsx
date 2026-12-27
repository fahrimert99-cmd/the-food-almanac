// Sahne 44 — CDC: gece düşme riski varsa yatmadan atıştır
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [100, 56, 1720])}>
        <Etiket t={t} bas={K(0, "a snack")} capa={[800, 690]} konum={[360, 850]} metin="BEDTIME SNACK" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Centers")} metin="Centers for Disease Control and Prevention" />
      <BaslikBlok t={t} bas={K(0, "at risk")} satirlar={["AT RISK OF", "GOING LOW", "OVERNIGHT?"]} x={60} y={250} boyut={80}
        renkler={["#1B2A41", "#CC5842", "#1B2A41"]} />
      <BaslikBlok t={t} bas={K(0, "have a snack")} satirlar={["HAVE A SNACK", "BEFORE BED"]} x={1860} y={250} boyut={78} hiza="sag" />
    </>
  );
};

export default S44;
