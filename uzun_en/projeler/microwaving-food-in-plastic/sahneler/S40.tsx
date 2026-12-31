// Sahne 40 — iki uyarı: düşük düzey, kanıt değil.
import React from "react";
import { BaslikBlok, Hap, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bitis = K(2, "neither one") - 0.2;
  const [sc, al] = pop(t, K(0, "Two cautions"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])} />
      <div style={{ position: "absolute", left: 1500, top: 150, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="TWO CAUTIONS" renk={RENK.altin} boyut={32} />
      </div>
      <BaslikBlok t={t} bas={K(0, "cautions") + 0.2} satirlar={s.meta.baslik!.satirlar} x={1500} y={280} boyut={100} hiza="orta" />
      <Liste t={t} x={1200} y={540} aralik={100} boyut={34} genislik={680} isaret="nokta" ogeler={[
        { bas: K(1, "many things"), metin: "Many changes at once", renk: RENK.altin, bitis },
        { bas: K(1, "reheating"), metin: "Reheating’s share: unknown", renk: RENK.altin, bitis },
      ]} />
      <Liste t={t} x={1200} y={540} aralik={100} boyut={34} genislik={680} isaret="onay" ogeler={[
        { bas: K(3, "chemicals in urine"), metin: "Measured: urine chemicals" },
      ]} />
      <Liste t={t} x={1200} y={640} aralik={100} boyut={34} genislik={680} isaret="carpi" ogeler={[
        { bas: K(3, "heart attacks"), metin: "Not heart attacks", renk: RENK.mercan },
        { bas: K(3, "memory"), metin: "Not memory", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 1500, top: 880, transform: `translate(-50%,-50%) scale(${pop(t, K(2, "healthier"), 0.5)[0]})`,
        opacity: pop(t, K(2, "healthier"), 0.5)[1] }}>
        <Hap metin="BETTER HEALTH: NOT SHOWN" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S40;
