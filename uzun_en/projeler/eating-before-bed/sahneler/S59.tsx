// Sahne 59 — aynı akşam yemeği, erken ve geç; küçük çalışmalar, uzun vade bilinmiyor.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "long-term");
  const hap = (bas: number, metin: string, renk: string, x: number, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={32} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])} />
      <Baslik t={t} bas={K(0, "small trials")} bitis={K(0, "same dinner") - 0.1} metin="SMALL TRIALS" x={960} y={115} boyut={82} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "same dinner")} bitis={son - 0.2} metin="SAME DINNER" x={960} y={115} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      {hap(K(0, "eaten late"), "EATEN LATE", RENK.lacivert, 1395, 830)}
      <div style={{ opacity: sol(t, son - 0.2) }}>
        {hap(K(0, "eaten late") + 0.25, "↑ HIGHER BLOOD SUGAR", RENK.mercan, 1395, 910)}
      </div>
      <VurguRozet t={t} bas={K(0, "tiny study")} bitis={K(0, "71") - 0.05} vurgu="TINY" not="STUDY" x={960} y={430} genislik={340} boyut={88} />
      <VurguRozet t={t} bas={K(0, "71")} bitis={son - 0.2} vurgu="≈ 71" not="YEARS OLD · TYPE 2 DIABETES" x={960} y={430} genislik={340} boyut={96} />
      <Baslik t={t} bas={son} metin="LONG TERM: UNKNOWN" x={960} y={115} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "unknown")} ad="soru" x={960} y={545} boyut={170} zemin={RENK.altin} />
    </>
  );
};

export default S59;
