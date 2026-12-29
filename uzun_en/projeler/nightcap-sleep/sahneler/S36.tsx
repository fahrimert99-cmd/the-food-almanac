// Sahne 36 — NIAAA: düşme riski, sakinleştirici ilaçlar.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOld = K(0, "older adults"), tRisk = K(0, "higher risk"), tFalls = K(0, "falls"), tDrink = K(0, "drinking");
  const tSed = K(0, "sedating medicines"), tMore = K(0, "raise that risk");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={tFalls} capa={[760, 830]} konum={[370, 700]} renk={RENK.altin} metin="FALLS" />
        <Etiket t={t} bas={tDrink} capa={[1610, 270]} konum={[1330, 140]} renk={RENK.altin} metin="DRINKING" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={tRisk} vurgu="HIGHER RISK" not="older adults: falls and other injuries" x={430} y={170} genislik={620} boyut={90} renk={RENK.mercan} />
      <VurguRozet t={t} bas={tSed} vurgu="+ SEDATING MEDICINES" not={t >= tMore ? "raise that risk further" : " "} x={430} y={400} genislik={620} boyut={52} renk={RENK.lacivert} />
    </>
  );
};

export default S36;
