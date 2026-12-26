// Sahne 41 — 2. adım: C vitaminli yiyecek aynı tabakta.
import React from "react";
import { Baslik, Etiket, Hap, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// merkezden konumlanan, zamanlı hap
const HapA: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; bitis?: number }> = ({ t, bas, x, y, metin, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={RENK.koyuYesil} />
    </div>
  );
};

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit = K(2, "Put it") - 0.2;
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 25, 1840])}>
        <Etiket t={t} bas={K(1, "orange slices")} bitis={bit} capa={[500, 440]} konum={[220, 420]} renk={RENK.koyuYesil} metin="ORANGE" />
        <Etiket t={t} bas={K(1, "strawberries")} bitis={bit} capa={[370, 650]} konum={[200, 790]} renk={RENK.koyuYesil} metin="STRAWBERRIES" />
        <Etiket t={t} bas={K(1, "tomatoes")} bitis={bit} capa={[1350, 790]} konum={[1660, 900]} renk={RENK.koyuYesil} metin="TOMATOES" />
        <Etiket t={t} bas={K(1, "broccoli")} bitis={bit} capa={[1540, 500]} konum={[1700, 320]} renk={RENK.koyuYesil} metin="BROCCOLI" />
        <Etiket t={t} bas={K(2, "beans")} capa={[1080, 460]} konum={[1350, 140]} renk={RENK.koyuYesil} metin="BEANS" />
      </Kamera>
      <div style={{ position: "absolute", left: 70, top: 120, transform: `scale(${sc})`, opacity: al, background: RENK.altin, color: "#fff",
        borderRadius: 999, padding: "10px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4 }}>STEP 2</div>
      <Baslik t={t} bas={K(1, "vitamin C")} metin="VITAMIN C" x={70} y={240} boyut={100} renk={RENK.koyuYesil} />
      <HapA t={t} bas={K(1, "bell pepper")} bitis={bit} x={1520} y={180} metin="BELL PEPPER" />
      <HapA t={t} bas={K(2, "same plate")} x={1660} y={150} metin="SAME PLATE" />
      <HapA t={t} bas={K(2, "greens")} x={1660} y={230} metin="OR GREENS" />
      <HapA t={t} bas={K(2, "fortified cereal")} x={1660} y={310} metin="OR FORTIFIED CEREAL" />
      <HapA t={t} bas={K(2, "works in the gut")} x={960} y={915} metin="WORKS IN THE GUT, ALONGSIDE THE IRON" />
    </>
  );
};

export default S41;
