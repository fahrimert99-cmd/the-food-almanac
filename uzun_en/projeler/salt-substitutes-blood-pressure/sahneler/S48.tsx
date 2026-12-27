// Sahne 48 — Peru tat testi: %25 potasyum karışımıyla pişen pirinç ayırt edilemedi.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "25 percent")} capa={[420, 450]} konum={[420, 285]} metin="25% POTASSIUM BLEND" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "regular salt")} capa={[960, 450]} konum={[1070, 285]} metin="REGULAR SALT" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "study")} />
      <Baslik t={t} bas={K(0, "taste")} metin="WHAT ABOUT TASTE?" x={960} y={170} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "156")} vurgu="156" not="adults in Peru" x={1600} y={240} genislik={320} boyut={96} />
      <Baslik t={t} bas={K(1, "could not tell")} metin="COULD NOT TELL THEM APART" x={960} y={890} boyut={80} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S48;
