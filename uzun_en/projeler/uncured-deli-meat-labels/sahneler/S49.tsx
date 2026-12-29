// Sahne 49 — ara sıra: daha az dilim, az sodyum, bol sebze.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tDom = K(1, "tomato");
  const chip = (bas: number, metin: string, renk: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1460, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, tDom - 0.3) }}>
        <Hap metin={metin} renk={renk} boyut={36} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [0, 45, 1780])}>
        <Etiket t={t} bas={tDom} capa={[780, 500]} konum={[1330, 590]} metin="TOMATO" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(1, "lettuce")} capa={[990, 390]} konum={[1330, 470]} metin="LETTUCE" renk={RENK.yesil} boyut={34} />
      </Kamera>
      {chip(K(0, "occasional treat"), "AN OCCASIONAL TREAT", RENK.altin, 500)}
      {chip(K(1, "lower sodium"), "LOWER SODIUM", RENK.lacivert, 620)}
      {/* görselde biber net değil: çizgisiz hap */}
      <div style={{ position: "absolute", left: 1330, top: 710, transform: `translate(-50%,-50%) scale(${pop(t, K(1, "peppers"), 0.5)[0]})`, opacity: pop(t, K(1, "peppers"), 0.5)[1] }}>
        <Hap metin="PEPPERS" renk={RENK.koyuYesil} boyut={34} />
      </div>
      <BaslikBlok t={t} bas={K(1, "fewer slices")} satirlar={b.satirlar} x={1460} y={170} boyut={100} hiza="orta" />
      <Not t={t} bas={K(1, "fill the rest")} metin={b.not!} x={1460} y={820} hiza="orta" boyut={40} genislik={600} />
    </>
  );
};

export default S49;
