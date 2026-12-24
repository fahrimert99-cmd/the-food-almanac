// Sahne 12 — yaban mersini ve üzüm/kuru üzüm: haftada 3 porsiyon başına düşük risk.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, Baslik, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t3 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [90, 60, 1760], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Blueberries")} capa={[520, 640]} konum={[240, 420]} metin="BLUEBERRIES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "Grapes")} capa={[1150, 390]} konum={[1520, 330]} metin="GRAPES" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "raisins")} capa={[1330, 680]} konum={[1690, 560]} metin="RAISINS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(1, "Every three")} bitis={t3} metin="PER 3 SERVINGS A WEEK" x={960} y={140} boyut={34} hiza="orta"
        renk={RENK.lacivert} font="inter" aralik={4} />
      <VurguRozet t={t} bas={K(1, "26 percent")} vurgu="≈ –26%" not="lower diabetes risk · blueberries" x={350} y={98} genislik={500}
        renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(2, "12 percent")} vurgu="≈ –12%" not="lower risk · grapes, raisins" x={1560} y={110} genislik={460}
        renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} y={890} />
    </>
  );
};

export default S12;
