// Sahne 25 — ağrı azaldı, ama 4 denemenin hepsi yüksek yanlılık riski taşıyor.
import React from "react";
import { Baslik, Kamera, Not, RENK, SP, VurguRozet, Ikon, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 34, 1820])} />
      <Baslik t={t} bas={K(0, "eased pain")} metin="PROMISING," x={1860} y={170} boyut={100} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "But")} metin="BUT SHAKY" x={1860} y={280} boyut={100} hiza="sag" renk={RENK.mercan} />
      <Ikon t={t} bas={K(0, "eased pain")} bitis={t2} ad="onay" x={1610} y={400} />
      <Not t={t} bas={K(0, "more than a placebo")} bitis={t2} metin="Less pain than with placebo" x={1610} y={470} hiza="orta" genislik={460} agirlik={800} boyut={36} />
      {[0, 1, 2, 3].map((i) => (
        <Ikon key={i} t={t} bas={K(1, "all four") + i * 0.14} ad="uyari" x={1430 + i * 120} y={420} boyut={94} zemin={RENK.mercan} />
      ))}
      <VurguRozet t={t} bas={K(1, "high risk")} vurgu="4 OF 4" not="trials at high risk of bias" x={1610} y={495} genislik={480} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "results differed")} metin="Results differed quite a bit" x={1640} y={750} hiza="orta" genislik={380} agirlik={800} boyut={36} />
    </>
  );
};

export default S25;
