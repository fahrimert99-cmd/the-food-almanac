// Sahne 16 — tarif: miktar, su, süre; sonunda günde üç fincan.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, INTER, eout, ilerle, pop } from "../kutuphane";

const Fincan: React.FC<{ t: number; bas: number; x: number }> = ({ t, bas, x }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <svg width={150} height={130} viewBox="0 0 150 130" style={{ position: "absolute", left: x, top: 700, opacity: al, transform: `scale(${sc})` }}>
      <path d="M20 40 H110 C110 90 95 112 65 112 C35 112 20 90 20 40 Z" fill="#9E2F45" stroke={RENK.lacivert} strokeWidth={5} />
      <path d="M108 52 C140 48 140 90 100 88" fill="none" stroke={RENK.lacivert} strokeWidth={6} />
      <path d="M50 30 C40 18 60 14 50 4 M80 30 C70 18 90 14 80 4" fill="none" stroke={RENK.altin} strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
};

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  const tUc = K(1, "three");
  const aU = eout(ilerle(t, tUc, 0.5));
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(0, "1.25")} capa={[480, 440]} konum={[260, 220]} metin="1.25 G HIBISCUS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "one tea bag")} capa={[500, 320]} konum={[850, 220]} metin="ABOUT ONE TEA BAG" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "8 ounces")} capa={[420, 750]} konum={[370, 930]} metin="ABOUT 8 OZ BOILED WATER" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b?.satirlar ?? ["THE RECIPE"]} x={1500} y={230} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "6 minutes")} vurgu={b?.vurgu ?? "6 MIN"} not="steeping time" x={1500} y={340} genislik={420} boyut={130} />
      <Ikon t={t} bas={K(0, "6 minutes") + 0.2} ad="saat" x={1235} y={440} zemin={RENK.altin} />
      <Fincan t={t} bas={tUc} x={1265} />
      <Fincan t={t} bas={tUc + 0.18} x={1435} />
      <Fincan t={t} bas={tUc + 0.36} x={1605} />
      {aU > 0 && (
        <div style={{ position: "absolute", left: 1500, top: 625, transform: "translateX(-50%)", opacity: aU, fontFamily: INTER,
          fontWeight: 800, fontSize: 36, letterSpacing: 3, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>THREE A DAY</div>
      )}
      <Not t={t} bas={0.9} bitis={K(0, "6 minutes") - 0.3} metin="each serving" x={1500} y={330} hiza="orta" />
    </>
  );
};

export default S16;
