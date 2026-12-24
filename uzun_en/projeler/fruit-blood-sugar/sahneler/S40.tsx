// Sahne 40 — tablo: elma suyu ≈41, bütün elma 36 (sahne 29); sorun daha çok kolayca çok içmek.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.1;
  const [sc, al] = pop(t, K(2, "higher peak"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "Apple juice")} capa={[1150, 600]} konum={[1700, 760]} metin="APPLE JUICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "whole apple")} capa={[650, 650]} konum={[300, 850]} metin="WHOLE APPLE" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "41")} bitis={son} vurgu="≈ 41" not="apple juice · glycemic index" x={310} y={200} boyut={140} genislik={440} />
      <VurguRozet t={t} bas={K(1, "not far")} bitis={son} vurgu="36" not="raw apple · glycemic index" x={300} y={450} boyut={110} genislik={440} renk={RENK.yesil} />
      <div style={{ position: "absolute", left: 370, top: 230, opacity: al, transform: `translateX(-50%) scale(${sc})`, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "14px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, color: RENK.murekkep }}>LESS ABOUT THE PEAK</div>
      <BaslikBlok t={t} bas={K(2, "easily")} satirlar={["EASY TO", "DRINK A LOT"]} x={370} y={400} boyut={96} hiza="orta" />
    </>
  );
};

export default S40;
