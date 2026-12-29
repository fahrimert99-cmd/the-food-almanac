// Sahne 6 — yaşla sıklık: ellili yaşlarda %30+, 80 üstünde %70+.
import React from "react";
import { BaslikBlok, CubukGrafik, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t30 = K(1, "30 percent"), t70 = K(1, "70 percent");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])} />
      <BaslikBlok t={t} bas={K(0, "very common")} satirlar={["VERY COMMON", "WITH AGE"]} x={1500} y={180} boyut={86} hiza="orta" />
      <CubukGrafik t={t} bas={t30} x={1210} y={470} w={620} h={330} maks={100} cubuklar={[
        { etiket: "IN THEIR 50s", deger: 30, metin: "30%+", renk: RENK.yesil, bas: t30 },
        { etiket: "OVER 80", deger: 70, metin: "70%+", renk: RENK.altin, bas: t70 },
      ]} />
      <Not t={t} bas={K(1, "American adults")} metin="US adults with diverticulosis" x={1520} y={890} hiza="orta" genislik={640} boyut={30} />
      <KaynakEtiketi t={t} metin="National Institutes of Health" bas={K(1, "National")} />
    </>
  );
};

export default S06;
