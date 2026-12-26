// Sahne 45 — beşinci ipucu: tabağın tamamı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, pop ile gelen hap
const Cip: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = (
  { t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tElma = c[3].bas;
  const cikis = tElma - 0.3;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        {/* masanın sağdaki keskin kesik kenarı kâğıda yumuşatılır */}
        <div style={{ position: "absolute", left: 870, top: 0, width: 1050, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 108px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(2, "Oats")} capa={[215, 420]} konum={[190, 215]} metin="OATS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "barley")} capa={[430, 640]} konum={[190, 850]} metin="BARLEY" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "beans")} capa={[850, 385]} konum={[1010, 215]} metin="BEANS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "lentils")} capa={[775, 505]} konum={[1020, 680]} metin="LENTILS" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={0.05} bitis={c[2].bas - 0.2} vurgu="5" x={1500} y={130} genislik={170} boyut={100} />
      <BaslikBlok t={t} bas={K(1, "whole plate") - 0.1} satirlar={["THE WHOLE", "PLATE"]} x={1500} y={360} boyut={118} hiza="orta" />
      <Cip t={t} bas={K(2, "soluble fiber")} bitis={cikis} x={1500} y={630} metin="SOLUBLE FIBER" renk={RENK.yesil} boyut={36} />
      <Not t={t} bas={K(2, "gel-forming")} bitis={cikis} metin="the same gel-forming kind" x={1500} y={690} hiza="orta" genislik={640} boyut={38} />
      <Cip t={t} bas={K(3, "one part")} x={1500} y={630} metin="APPLES: ONE PART" renk={RENK.mercan} boyut={36} />
      <Cip t={t} bas={K(3, "alongside")} x={1500} y={730} metin="+ YOUR DOCTOR'S STEPS" renk={RENK.yesil} boyut={36} />
    </>
  );
};

export default S45;
