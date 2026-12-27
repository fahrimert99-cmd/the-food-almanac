// Sahne 38 — kalp krizi sayacak kadar uzun avokado denemesi yok; elde uzun dönem gözlem var.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(1, "avocado")} capa={[510, 330]} konum={[840, 140]} metin="AVOCADO" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "actual heart disease")} satirlar={b.satirlar} x={1480} y={260} boyut={150} hiza="orta" />
      <Liste t={t} x={1180} y={590} aralik={130} boyut={36} genislik={700} isaret="carpi"
        ogeler={[{ bas: K(1, "No avocado trial"), metin: "No trial long enough to count heart attacks", renk: RENK.mercan }]} />
      <Liste t={t} x={1180} y={750} boyut={36} genislik={700} isaret="onay"
        ogeler={[{ bas: K(2, "long-term observation"), metin: "Long-term observation", renk: RENK.yesil }]} />
    </>
  );
};

export default S38;
