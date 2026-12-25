// Sahne 15 — 2016 bulgusu (küçük bağ, %4) uzun takipte netliğini yitirir.
import React from "react";
import { Baslik, Etiket, Ikon, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNet = K(1, "no longer");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "baked")} capa={[870, 370]} konum={[440, 290]} metin="BAKED, BOILED, MASHED" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "2016")} vurgu="2016" not="same groups, earlier look" x={250} y={520} genislik={360}
        renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "4 percent") - 0.2} vurgu="≈4%" not="a small link" x={1650} y={300} genislik={340} />
      <Baslik t={t} bas={K(1, "longer follow-up")} metin="LONGER FOLLOW-UP" x={960} y={62} boyut={48} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tNet} metin="NO LONGER CLEAR" x={960} y={142} boyut={80} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={K(1, "clear")} ad="soru" x={1816} y={300} boyut={96} zemin={RENK.mercan} />
    </>
  );
};

export default S15;
