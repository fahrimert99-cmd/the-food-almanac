// Sahne 38 — düzeltmeden sonra fark kayboluyor; elma yiyenler başka yönlerden de farklı olabilir.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFark = K(1, "After that"), tInsan = K(2, "People");
  const haplar = [
    { bas: K(0, "background"), metin: "BACKGROUND", x: 520 },
    { bas: K(0, "health"), metin: "HEALTH", x: 1460 },
  ];
  const tSoru = K(2, "many other ways");
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])} />
      <Baslik t={t} bas={K(0, "accounted")} bitis={tFark + 0.1} metin="ACCOUNTING FOR DIFFERENCES" x={960} y={95} boyut={70} renk={RENK.lacivert} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 190, opacity: al * sol(t, tFark + 0.3),
            transform: `translate(-50%, -50%) scale(${sc})` }}>
            <Hap metin={h.metin} renk={RENK.altin} boyut={32} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "the gap")} bitis={tInsan - 0.35} metin="THE GAP FADED" x={960} y={92} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "statistically")} bitis={tInsan - 0.35} metin="No longer statistically significant" x={960} y={148} boyut={34} hiza="orta" genislik={900} agirlik={800} />
      <div style={{ opacity: eout(ilerle(t, tInsan, 0.3)) }}>
        <Baslik t={t} bas={tInsan} metin="APPLE EATERS MAY DIFFER" x={960} y={95} boyut={80} renk={RENK.lacivert} hiza="orta" />
      </div>
      <Ikon t={t} bas={tSoru} ad="soru" x={450} y={400} zemin={RENK.altin} />
      <Ikon t={t} bas={tSoru + 0.3} ad="soru" x={820} y={250} zemin={RENK.altin} />
      <Ikon t={t} bas={tSoru + 0.6} ad="soru" x={1500} y={340} zemin={RENK.altin} />
    </>
  );
};

export default S38;
