// Sahne 2 — gece porsiyonu: ay, fıstık tabağı, ölçüm cihazı.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sp, ap] = pop(t, K(0, "prediabetes"), 0.5);
  const [sk, ak] = pop(t, K(0, "small carbohydrate"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "nightly")} capa={[640, 300]} konum={[280, 340]} metin="NIGHTLY SERVING" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "blood sugar")} capa={[1270, 500]} konum={[1660, 610]} metin="BLOOD SUGAR" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 280, top: 170, transform: `translate(-50%, 0) scale(${sp})`, opacity: ap }}>
        <Hap metin="PREDIABETES" renk={RENK.mercan} boyut={32} />
      </div>
      <Baslik t={t} bas={K(0, "no better")} metin="NO BETTER" x={1650} y={180} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 1660, top: 250, transform: `translate(-50%, 0) scale(${sk})`, opacity: ak }}>
        <Hap metin="VS. CARB SNACK" renk={RENK.altin} boyut={28} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S02;
