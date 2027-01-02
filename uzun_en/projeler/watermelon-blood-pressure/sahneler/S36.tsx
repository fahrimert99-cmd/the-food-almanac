// Sahne 36 — on bardağın şekeri ve kalorisi
import React from "react";
import { BaslikBlok, eout, Etiket, Hap, ilerle, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, RENK, SP, sol, VurguRozet } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tPlan = K(1, "not a plan"), tDia = K(1, "diabetes");
  const pPlan = eout(ilerle(t, tPlan, 0.5));
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={K(0, "Ten cups")} bitis={tPlan} capa={[420, 300]} konum={[230, 170]} metin="TEN CUPS" renk={RENK.mercan} />
        <Etiket t={t} bas={tDia} capa={[1225, 640]} konum={[1090, 210]} metin="DIABETES · PREDIABETES" renk={RENK.lacivert} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1620} y={190} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "94")} vurgu={b.vurgu!} not="natural sugar in ten cups" x={1620} y={390} genislik={420} boyut={130} />
      <VurguRozet t={t} bas={K(0, "460")} vurgu="~460" not="calories" x={1620} y={630} genislik={420} renk={RENK.mercan} bitis={1e9} />
      <div style={{ position: "absolute", left: 1620, top: 878, opacity: pPlan * sol(t, 1e9), transform: `translate(-50%, ${(1 - pPlan) * 14}px)` }}>
        <Hap metin="NOT A PRESSURE PLAN" renk={RENK.mercan} boyut={28} />
      </div>
    </>
  );
};
export default S36;
