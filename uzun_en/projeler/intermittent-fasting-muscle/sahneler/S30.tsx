// Sahne 30 — iyi haber: kavrama gücü hafif arttı, sandalyeden beş kez kalkış biraz hızlandı.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(1, "grip strength")} capa={[1290, 345]} konum={[1600, 175]} metin="GRIP STRENGTH ↑" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "from a chair")} capa={[780, 670]} konum={[260, 740]} metin="CHAIR STANDS × 5" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "good news")} metin="SOME" x={60} y={200} boyut={80} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "good news") + 0.18} metin="GOOD NEWS" x={60} y={294} boyut={60} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "whole group")} metin="Average, whole group" x={64} y={345} boyut={28} />
      <Not t={t} bas={K(1, "slightly quicker")} metin="SLIGHTLY QUICKER" x={90} y={790} boyut={32} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S30;
