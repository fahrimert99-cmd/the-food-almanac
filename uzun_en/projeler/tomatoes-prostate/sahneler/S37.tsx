// Sahne 37 — Amerikan denemesi: 30 mg likopen ya da boş kapsül, 6 ay.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [20, 15, 1870], [60, 45, 1780])}>
        <Etiket t={t} bas={K(0, "30 milligrams")} capa={[530, 600]} konum={[330, 420]} metin="30 MG LYCOPENE / DAY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "dummy capsule")} capa={[830, 465]} konum={[830, 320]} metin="DUMMY CAPSULE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "six months")} capa={[1220, 610]} konum={[1610, 440]} metin="6 MONTHS" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "American trial")} metin="A LATER TRIAL" x={960} y={140} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "precancerous")} metin="men with precancerous changes" x={960} y={205} boyut={34} agirlik={800} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "Fifty-eight")} vurgu="58" not="men finished" x={1660} y={130} genislik={290} />
    </>
  );
};

export default S37;
