// Sahne 18 — Penn State çalışması: 48 kişi, iki dönem, herkes iki atıştırmalığı da denedi.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBoth = K(2, "Everyone");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} bas={K(0, "cholesterol-lowering")} bitis={K(1, "All") - 0.2} capa={[730, 530]} konum={[340, 450]}
          metin="CHOLESTEROL-LOWERING DIET" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "planned")} capa={[370, 520]} konum={[300, 420]} metin="ALL FOOD PLANNED" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "both snacks")} capa={[1630, 500]} konum={[1660, 300]} metin="ALMOND SNACK" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "48")} bitis={tBoth - 0.3} vurgu="48" not="adults with high LDL" x={330} y={150} genislik={420} boyut={130} />
      <BaslikBlok t={t} bas={tBoth} satirlar={["BOTH SNACKS,", "SAME PEOPLE"]} x={70} y={220} boyut={82} />
      <AdimAkisi t={t} x={960} y={890} boyut={32} adimlar={[
        { bas: K(0, "two"), metin: "PERIOD 1 · 6 WEEKS", renk: RENK.koyuYesil },
        { bas: K(0, "periods"), metin: "PERIOD 2 · 6 WEEKS", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S18;
