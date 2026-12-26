// Sahne 48 — diğer kafein kaynakları: siyah çay, kola, enerji içeceği, takviyeler
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSayi = K(2, "A 12 ounce");
  const [sc, al] = pop(t, K(1, "supplements"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "Black tea")} capa={[760, 760]} konum={[760, 910]} metin="BLACK TEA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "colas")} capa={[1180, 760]} konum={[1180, 910]} metin="COLA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "energy drinks")} capa={[1600, 760]} konum={[1600, 910]} metin="ENERGY DRINK" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "other sources") - 0.2} bitis={tSayi - 0.3} satirlar={["OTHER SOURCES"]} x={960} y={130} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 225, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, tSayi - 0.3) }}>
        <Hap metin="+ SOME SUPPLEMENTS" renk={RENK.altin} boyut={30} />
      </div>
      <VurguRozet t={t} bas={K(2, "70")} vurgu="≈70 MG" not="12 oz black tea" x={750} y={76} genislik={380} boyut={90} />
      <VurguRozet t={t} bas={K(2, "40 to")} vurgu="40–250" not="mg · 12 oz energy drink" x={1610} y={106} genislik={400} boyut={90} renk={RENK.koyuYesil} />
    </>
  );
};

export default S48;
