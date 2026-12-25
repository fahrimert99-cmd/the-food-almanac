// Sahne 49 — zorlama yok: tabakta seçenekler.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (x,y = merkez)
const Pil: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};
const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(3, "No single food");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <Etiket t={t} bas={K(2, "yogurt")} metin="YOGURT" renk={RENK.altin} capa={[1350, 420]} konum={[1700, 260]} />
        <Etiket t={t} bas={K(2, "beans")} metin="BEANS" renk={RENK.mercan} capa={[760, 720]} konum={[260, 860]} />
        <Etiket t={t} bas={K(2, "vegetables")} metin="VEGETABLES" renk={RENK.yesil} capa={[610, 500]} konum={[230, 610]} />
        <Etiket t={t} bas={K(2, "whole grains")} metin="WHOLE GRAINS" renk={RENK.altin} capa={[1170, 690]} konum={[1660, 860]} />
      </Kamera>
      <VurguRozet t={t} bas={0.05} vurgu="5" x={150} y={60} genislik={150} boyut={84} />
      <BaslikBlok t={t} bas={K(1, "Don't force")} satirlar={["DON'T", "FORCE IT"]} x={70} y={290} boyut={76} />
      <Pil t={t} bas={K(2, "diabetes-wise")} bitis={son} metin="A DIABETES-WISE PLATE" x={960} y={80} />
      <Pil t={t} bas={son} metin="NO SINGLE FOOD DECIDES YOUR RISK" renk={RENK.altin} x={960} y={80} />
    </>
  );
};

export default S49;
