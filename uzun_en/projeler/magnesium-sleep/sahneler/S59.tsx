// Sahne 59 — besin kaynakları etiketleri, ardından takviye sınırı.
import React from "react";
import { Etiket, Kamera, Ortu, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "If you try");
  const cikis = gecis - 0.1;
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "seeds")} bitis={cikis} capa={[455, 225]} konum={[250, 170]} metin="SEEDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "nuts")} bitis={cikis} capa={[335, 530]} konum={[190, 420]} metin="NUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "beans")} bitis={cikis} capa={[765, 170]} konum={[950, 120]} metin="BEANS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "greens")} bitis={cikis} capa={[1640, 200]} konum={[1720, 440]} metin="GREENS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "whole grains")} bitis={cikis} capa={[1360, 640]} konum={[980, 880]} metin="WHOLE GRAINS" renk={RENK.altin} />
      </Kamera>
      <Ortu a={0.6 * eout(ilerle(t, gecis, 0.6))} />
      <VurguRozet t={t} bas={K(1, "supplement")} vurgu="SUPPLEMENT?" x={960} y={190} genislik={700} boyut={84} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "350")} vurgu="≤ 350 MG" not="stay within this amount" x={960} y={380} genislik={760} boyut={180} />
      <VurguRozet t={t} bas={K(1, "unless")} vurgu="UNLESS YOUR CLINICIAN" not="says otherwise" x={960} y={730} genislik={760}
        boyut={52} renk={RENK.koyuYesil} />
    </>
  );
};

export default S59;
