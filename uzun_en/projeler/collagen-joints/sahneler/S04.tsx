// Sahne 4 — kanal adı, sonra soru: yutunca kolajene ne olur?
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, MARKA, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIlk = c[1].bas;
  const p = eout(ilerle(t, K(0, "The Food"), 0.6)) * sol(t, tIlk - 0.1);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Parcaciklar t={t} bas={K(1, "swallow")} kaynak={[720, 720]} hedef={[1640, 500]} adet={14} aralik={0.06} omur={1.1} renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "collagen")} capa={[700, 750]} konum={[330, 800]} metin="COLLAGEN" renk={RENK.altin} boyut={32} />
      </Kamera>
      <div style={{ position: "absolute", left: 110, top: 270, width: 220 * p, height: 6, background: RENK.altin }} />
      <Baslik t={t} bas={K(0, "The Food")} bitis={tIlk - 0.1} metin={MARKA.filigran} x={106} y={370} boyut={92} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what happens")} metin="WHAT HAPPENS" x={106} y={300} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "after")} metin="AFTER YOU" x={106} y={420} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "swallow")} metin="SWALLOW IT?" x={106} y={540} boyut={104} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "swallow") + 0.5} ad="soru" x={1640} y={500} boyut={150} zemin={RENK.altin} />
    </>
  );
};

// kanal adı ekranda: filigran gizli
export const ayar = { filigran: false };

export default S04;
