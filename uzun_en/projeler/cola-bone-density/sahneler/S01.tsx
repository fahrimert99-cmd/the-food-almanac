// Sahne 1 — günlük kola ve kalça: giriş kancası.
import React from "react";
import { AltSis, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "cola")} bitis={K(1, "women") - 0.2} capa={[420, 560]} konum={[160, 360]} metin="COLA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "hip")} capa={[1180, 750]} konum={[900, 880]} metin="HIP" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "Framingham")} y={48} />
      <Baslik t={t} bas={K(0, "every day")} bitis={K(1, "study") - 0.1} metin="DAILY COLA?" x={960} y={120} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "women")} metin="DAILY COLA AND HIPS" x={1250} y={120} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "3.7")} vurgu="–3.7%" not="hip bone density in women" x={845} y={390} genislik={250} boyut={76} />
    </>
  );
};

export default S01;
