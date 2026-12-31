// Sahne 16 — Brezilya denemesi: 26 yetişkin, chia unu ya da plasebo.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "chia flour")} capa={[660, 600]} konum={[300, 520]} renk={RENK.koyuYesil} metin="CHIA FLOUR" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "trial")} />
      <BaslikBlok t={t} bas={K(0, "Brazil")} satirlar={["BRAZIL"]} x={400} y={300} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "26")} vurgu="26" not="adults with high blood pressure" x={1680} y={220} genislik={380} boyut={120} />
      <AdimAkisi t={t} numarali={false} x={610} y={165} boyut={30} adimlar={[
        { bas: K(0, "35"), metin: "35 g CHIA FLOUR", renk: RENK.yesil },
        { bas: K(0, "placebo"), metin: "OR PLACEBO", renk: RENK.altin },
        { bas: K(0, "twelve"), metin: "12 WEEKS", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S16;
