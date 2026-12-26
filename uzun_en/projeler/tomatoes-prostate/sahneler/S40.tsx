// Sahne 40 — besin mi alışkanlık mı: solda görsel, sağda iki olası açıklama.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const HapG: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBir = K(1, "tomato brings"), tComp = K(1, "compounds"), tIki = K(1, "people who"), tSon = K(2, "don't know");
  const halka = (cx: number, cy: number, r: number, i: number) => {
    const [sc, al] = pop(t, tComp + i * 0.18, 0.45);
    return <circle key={i} cx={cx} cy={cy} r={r * sc} fill="none" stroke={RENK.altin} strokeWidth={6} strokeDasharray="14 12"
      opacity={al * sol(t, tIki)} />;
  };
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 22, 1830])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {halka(280, 320, 150, 0)}
          {halka(280, 670, 130, 1)}
          {halka(975, 590, 120, 2)}
          {halka(940, 820, 135, 3)}
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "food and")} bitis={tBir - 0.15} metin="FOOD VS PILLS" x={1500} y={440} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "differ")} bitis={tBir - 0.15} metin="WHY DIFFERENT?" x={1500} y={560} boyut={68} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tBir} metin="WHOLE FOOD" x={1500} y={220} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <HapG t={t} bas={tComp} x={1500} y={345} metin="LYCOPENE + MANY COMPOUNDS" renk={RENK.yesil} />
      <Baslik t={t} bas={tIki} metin="OR HABITS?" x={1500} y={510} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <HapG t={t} bas={K(1, "live differently")} x={1500} y={635} metin="MAY LIVE DIFFERENTLY" renk={RENK.altin} />
      <Ikon t={t} bas={tSon} ad="soru" x={1500} y={760} boyut={100} zemin={RENK.lacivert} />
      <Baslik t={t} bas={tSon} metin="WE DON'T KNOW" x={1500} y={875} boyut={64} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S40;
