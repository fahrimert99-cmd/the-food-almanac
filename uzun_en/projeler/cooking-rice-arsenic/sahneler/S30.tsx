// Sahne 30 — tek pirinç tanesi: kepek + öz, arsenik dış katmanlarda.
import React from "react";
import { Etiket, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAr = K(1, "Arsenic"), tWhole = K(2, "whole grain"), tMore = K(2, "more arsenic");
  const aHalka = eout(ilerle(t, K(1, "exactly"), 0.8));
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "bran")} metin="BRAN" renk={RENK.altin} capa={[600, 575]} konum={[330, 420]} />
        <Etiket t={t} bas={K(0, "germ")} metin="GERM" renk={RENK.yesil} capa={[560, 810]} konum={[300, 760]} />
        {/* dış katman vurgusu */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M 545 800 C 470 640 640 400 850 290 C 1050 185 1280 190 1418 128 C 1380 240 1290 400 1180 560 C 1030 750 760 860 545 800 Z"
            fill="none" stroke={RENK.mercan} strokeWidth={9} strokeDasharray="22 14" opacity={aHalka} />
        </svg>
        <Parcaciklar t={t} bas={tAr} kaynak={[1560, 800]} hedef={[1060, 600]} adet={46} aralik={0.11} kavis={-60}
          renk={RENK.mercan} hedefYayilma={300} tohum="s30" />
      </Kamera>
      <Not t={t} bas={K(0, "polished off")} bitis={tAr - 0.2} metin="Polished off to make white rice" x={1860} y={770} hiza="sag" genislik={560} />
      <Etiket t={t} bas={tAr} metin="ARSENIC" renk={RENK.mercan} capa={[1190, 540]} konum={[1590, 790]} />
      <Etiket t={t} bas={tWhole} metin="WHOLE GRAIN" renk={RENK.yesil} capa={[1270, 330]} konum={[1610, 230]} />
      <VurguRozet t={t} bas={tMore} vurgu="MORE" not="arsenic held too" x={1600} y={310} genislik={340} boyut={88} renk={RENK.mercan} />
    </>
  );
};

export default S30;
