// Sahne 24 — berrak meyve suyunda LDL: solda görsel, sağda iki çubuk.
import React from "react";
import { Baslik, CubukGrafik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tElma = K(0, "whole apples"), tDusuk = K(0, "drift lower"), tSu = K(1, "clear juice"), t7 = K(1, "7 percent");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1840])}>
        <Etiket t={t} bas={tElma} capa={[260, 700]} konum={[170, 450]} metin="WHOLE APPLE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tSu} metin={b.satirlar[0]} x={1440} y={160} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={t7} vurgu={b.vurgu!} not={b.not} x={1440} y={240} genislik={520} renk={RENK.mercan} />
      <CubukGrafik t={t} bas={tDusuk - 0.6} x={1060} y={520} w={760} h={340} maks={115} birimEtiketi="LDL" cubuklar={[
        { etiket: "Whole apples + pulp", deger: 100, metin: "", renk: RENK.yesil, bas: tDusuk - 0.6 },
        { etiket: "Clear juice", deger: 107, metin: "", renk: RENK.mercan, bas: tSu },
      ]} />
      <Baslik t={t} bas={tDusuk} bitis={t7} metin="DRIFTED LOWER" x={1250} y={470} boyut={46} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S24;
