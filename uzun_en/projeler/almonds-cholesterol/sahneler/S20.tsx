// Sahne 20 — sonuç: LDL yaklaşık 5 mg/dL daha düşük, kilo aynı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(1, "did not")} capa={[570, 790]} konum={[1300, 810]} metin="BODY WEIGHT: NO DIFFERENCE" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "almond diet")} satirlar={b.satirlar} x={1430} y={200} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "about 5")} vurgu={b.vurgu!} not={b.not} x={1430} y={440} genislik={600} boyut={160} renk={RENK.koyuYesil} />
    </>
  );
};

export default S20;
