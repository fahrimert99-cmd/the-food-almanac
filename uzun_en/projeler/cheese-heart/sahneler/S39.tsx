// Sahne 39 — Avustralya bakım evleri denemesi: süt, yoğurt, peynir eklendi; ortalama 86 yaş, 2 yıla kadar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "milk")} capa={[1075, 350]} konum={[1420, 250]} metin="MILK" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "yogurt")} capa={[790, 405]} konum={[480, 250]} metin="YOGURT" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "cheese")} capa={[1150, 440]} konum={[1700, 420]} metin="CHEESE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "Australian")} satirlar={["AUSTRALIAN CARE HOMES"]} x={960} y={150} boyut={84} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "86")} vurgu="86" not="average age of residents" x={190} y={520} genislik={290} boyut={130} />
      <VurguRozet t={t} bas={K(1, "up to")} vurgu="UP TO 2" not="years of follow-up" x={1745} y={550} genislik={290} boyut={72} renk={RENK.yesil} />
    </>
  );
};

export default S39;
