// Sahne 30 — mango ≈51, ananas ≈59; karpuz 76 = yüksek. Vazgeçmeli mi?
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const g = K(1, "Watermelon") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [20, 50, 1780])}>
        <div style={{ position: "absolute", left: 1055, top: 0, width: 865, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 100px)` }} />
        <Etiket t={t} bitis={g} bas={K(0, "Mango")} metin="MANGO ≈ 51" capa={[330, 830]} konum={[210, 925]} renk={RENK.koyuYesil} />
        <Etiket t={t} bitis={g} bas={K(0, "pineapple")} metin="PINEAPPLE ≈ 59" capa={[930, 690]} konum={[1470, 690]} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={g + 0.1} satirlar={b?.satirlar ?? ["WATERMELON"]} x={1500} y={220} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "76")} vurgu={b?.vurgu ?? "76"} not={b?.not} x={1500} y={320} boyut={170} genislik={420} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "high")} metin="HIGH" x={1500} y={605} boyut={56} agirlik={800} renk={RENK.mercan} hiza="orta" genislik={500} />
      <VurguRozet t={t} bas={K(2, "give up")} vurgu="GIVE IT UP?" not="on a summer day" x={1500} y={730} boyut={70} genislik={520} renk={RENK.lacivert} />
    </>
  );
};

export default S30;
