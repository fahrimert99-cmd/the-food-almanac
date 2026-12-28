// Sahne 30 — 2022 birleştirilmiş analiz: 16 çalışma, 1M+ yetişkin.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec1 = c[1].bas - 0.2, gec2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1840])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {/* 1. cümle: çalışma büyüklüğü */}
      <BaslikBlok t={t} bas={K(0, "16 studies")} satirlar={["16 STUDIES"]} x={1550} y={280} boyut={110} hiza="orta" bitis={gec1} />
      <VurguRozet t={t} bas={K(0, "one million")} vurgu="1M+" not="adults" x={1550} y={390} genislik={440} boyut={150} bitis={gec1} />
      <Not t={t} bas={K(0, "followed")} metin="followed about 15 years" x={1550} y={680} hiza="orta" genislik={600} boyut={40} bitis={gec1} />
      {/* 2. cümle: en yüksek ve en düşük alım */}
      <Not t={t} bas={K(1, "highest intakes")} metin="HIGHEST vs LOWEST INTAKE" x={1550} y={300} hiza="orta" genislik={640}
        boyut={34} agirlik={800} bitis={gec2} />
      <BaslikBlok t={t} bas={K(1, "no clear")} satirlar={["NO CLEAR", "INCREASE"]} x={1550} y={460} boyut={112} hiza="orta" bitis={gec2} />
      <Not t={t} bas={K(1, "most cancers")} metin="in most cancers" x={1550} y={680} hiza="orta" genislik={600} boyut={44} bitis={gec2} />
      {/* 3. cümle: analiz dışında kalanlar */}
      <BaslikBlok t={t} bas={c[2].bas} satirlar={["LEFT OUT"]} x={1550} y={300} boyut={100} hiza="orta" />
      <Liste t={t} x={1400} y={430} aralik={100} boyut={48} genislik={460} isaret="nokta" ogeler={[
        { bas: K(2, "Breast"), metin: "Breast", renk: RENK.altin },
        { bas: K(2, "womb"), metin: "Womb", renk: RENK.altin },
        { bas: K(2, "ovarian"), metin: "Ovarian", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S30;
