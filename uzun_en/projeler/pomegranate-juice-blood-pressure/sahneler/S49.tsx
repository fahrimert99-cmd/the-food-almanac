// Sahne 49 — İki: yüzde 100 nar suyu, içindekiler listesini oku.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, x: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x, top: 905, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={30} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(1, "100 percent")} capa={[440, 400]} konum={[180, 330]} metin="100%" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "Blends")} capa={[810, 540]} konum={[1110, 260]} metin="BLEND OR DRINK?" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Two")} metin="STEP 2 OF 5" x={960} y={52} boyut={26} hiza="orta" font="inter" aralik={6} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "100 percent")} metin="100% POMEGRANATE JUICE" x={960} y={122} boyut={78} hiza="orta" renk={RENK.koyuYesil} />
      {hap(K(2, "other juices"), 420, "MOSTLY OTHER JUICES?", RENK.mercan)}
      {hap(K(2, "added sweeteners"), 980, "ADDED SWEETENERS?", RENK.mercan)}
      {hap(K(2, "read the ingredient"), 1520, "READ THE INGREDIENTS", RENK.yesil)}
    </>
  );
};

export default S49;
