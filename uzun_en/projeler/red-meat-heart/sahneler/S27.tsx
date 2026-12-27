// Sahne 27 — yüksek ve düşük doymuş yağlı iki grup
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const grup = (bas: number, x: number, y: number, ust: string, alt: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al, textAlign: "center" }}>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 26, letterSpacing: 4, color: RENK.lacivert, marginBottom: 8 }}>{ust}</div>
        <Hap metin={alt} renk={renk} boyut={28} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 12, 1860])}>
        <Etiket t={t} bas={K(0, "butter")} capa={[460, 650]} konum={[250, 880]} metin="BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "full-fat")} capa={[390, 510]} konum={[660, 880]} metin="FULL-FAT DAIRY" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={70} y={160} boyut={90} />
      {grup(K(0, "high"), 850, 230, "ONE GROUP", "HIGH SATURATED FAT", RENK.mercan)}
      {grup(K(1, "other"), 1672, 215, "OTHER GROUP", "LOW SATURATED FAT", RENK.yesil)}
    </>
  );
};
export default S27;
