// Sahne 54 — özet: çok yüksek ölçümde yaklaşık bir fincan; doktor ve ölçüm.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        {/* görselin sağ yarısındaki farklı kâğıt tonu (dikiş) yumuşakça örtülür */}
        <div style={{ position: "absolute", left: 940, top: 0, width: 980, height: 1080,
          background: "linear-gradient(to right, rgba(244,243,235,0) 0px, rgb(244,243,235) 82px)" }} />
        <Etiket t={t} bas={K(0, "about one cup")} capa={[520, 340]} konum={[760, 140]} metin="ABOUT ONE CUP" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "160")} satirlar={s.meta.baslik!.satirlar} x={1180} y={260} boyut={128}
        renkler={[RENK.mercan, RENK.koyuYesil]} />
      <Liste t={t} x={1180} y={590} aralik={110} boyut={42} genislik={700} isaret="onay"
        ogeler={[
          { bas: K(1, "Talk it over"), metin: "Talk with your doctor" },
          { bas: K(1, "measure"), metin: "Measure before you pour" },
        ]} />
    </>
  );
};

export default S54;
