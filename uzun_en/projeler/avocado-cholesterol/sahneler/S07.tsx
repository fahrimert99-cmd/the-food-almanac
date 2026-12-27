// Sahne 7 — avokado ve zeytinyağı; sağda tekli doymamış / doymuş yağ çubukları.
import React from "react";
import { AbsoluteFill, BaslikBlok, CubukGrafik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t13 = K(0, "13"), t3 = K(1, "3 grams");
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 20, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "olive oil")} capa={[760, 480]} konum={[880, 130]} metin="OLIVE OIL" renk={RENK.altin} />
        <Etiket t={t} bas={t13} capa={[330, 420]} konum={[250, 170]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={0.2} metin="USDA FoodData Central" />
      <BaslikBlok t={t} bas={K(0, "monounsaturated")} satirlar={["MOSTLY", "UNSATURATED"]} x={1500} y={185} boyut={96} hiza="orta" />
      <CubukGrafik t={t} bas={t13} x={1160} y={480} w={680} h={350} maks={14}
        cubuklar={[
          { etiket: "Monounsaturated", deger: 13, metin: "≈13 g", renk: RENK.yesil, bas: t13 },
          { etiket: "Saturated", deger: 3, metin: "≈3 g", renk: RENK.mercan, bas: t3 },
        ]} />
    </AbsoluteFill>
  );
};

export default S07;
