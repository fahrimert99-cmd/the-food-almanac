// Sahne 31 — büyük tansiyon yaklaşık 5 puan düştü; ama bir pürüz var.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "there is a catch"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* ahşap ile boş kâğıt arasındaki sert kenar yumuşatılır */}
        <div style={{ position: "absolute", left: 1040, top: 0, width: 880, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 112px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[420, 580]} konum={[300, 130]} metin="ARM CUFF" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Top number")} metin={s.meta.baslik?.satirlar[0] ?? "SYSTOLIC"} x={1500} y={220} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "Top number") + 0.2} metin="top number blood pressure" x={1500} y={305} boyut={30} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(0, "five points")} vurgu={s.meta.baslik?.vurgu ?? "–5"} not={s.meta.baslik?.not ?? "mmHg over four weeks"}
        x={1500} y={390} renk={RENK.koyuYesil} genislik={440} boyut={160} />
      <div style={{ position: "absolute", left: 1500, top: 750, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="BUT THERE IS A CATCH" renk={RENK.mercan} boyut={34} />
      </div>
    </>
  );
};

export default S31;
