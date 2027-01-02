// Sahne 3 — üç tava: ne zaman değiştirmeli, hangi alışkanlığı bırakmalı.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDegis = K(0, "when to replace");
  const tAlis = K(0, "cooking habit");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [80, 45, 1760])}>
        {/* sağdaki tavanın hayalet sap gölgesi */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="1712,466 1724,446 1772,414 1840,382 1915,358 1915,455 1835,495 1752,518 1736,500" fill="rgb(242,242,233)" style={{ filter: "blur(2px)" }} />
        </svg>
        <Etiket t={t} bas={K(0, "replace")} capa={[400, 560]} konum={[420, 880]} metin="WHEN TO REPLACE?" renk={RENK.altin} />
        <Etiket t={t} bas={tAlis} capa={[1460, 570]} konum={[1400, 880]} metin="WHICH HABIT TO STOP?" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END," x={960} y={170} boyut={56} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={K(0, "you'll know")} metin="YOU'LL KNOW" x={960} y={270} boyut={108} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={tDegis} ad="soru" x={330} y={270} zemin={RENK.altin} />
      <Ikon t={t} bas={tAlis + 0.3} ad="soru" x={1590} y={270} zemin={RENK.mercan} />
    </>
  );
};

export default S03;
