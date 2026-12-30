// Sahne 23 — havuzlama neden işe yarar; denemeler doz, süre ve katılımcı bakımından farklı.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, SP, RENK, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const FARKLAR: [string, number][] = [["doses", 640], ["length", 930], ["volunteers", 1250]];

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ikinci = s.cumleler[1].bas;
  const ust = eout(ilerle(t, 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/23" sinirla={false} pencere={kameraYolu(t, s.sure, [40, -70, 1840], [80, -50, 1760])} />
      {/* rafın üstündeki boş alan yazı zemini */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 380, opacity: ust,
        background: `linear-gradient(to bottom, ${kagit(0.98)} 0%, ${kagit(0.94)} 72%, ${kagit(0)} 100%)` }} />
      <Baslik t={t} bas={K(0, "Pooling")} bitis={ikinci - 0.2} metin="ONE SMALL STUDY" x={960} y={140} boyut={88}
        renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "high or low")} bitis={ikinci - 0.2} metin="HIGH OR LOW BY CHANCE" x={960} y={245} boyut={72}
        renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "differed")} metin="THE TRIALS DIFFERED" x={960} y={140} boyut={88} renk={RENK.lacivert} hiza="orta" />
      {FARKLAR.map(([k, x]) => {
        const [sc, al] = pop(t, K(1, k), 0.5);
        return (
          <div key={k} style={{ position: "absolute", left: x, top: 260, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
            <Hap metin={k.toUpperCase()} renk={RENK.altin} boyut={32} />
          </div>
        );
      })}
      <Ikon t={t} bas={K(1, "rough guide")} ad="uyari" x={700} y={875} boyut={84} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 770, top: 845, opacity: eout(ilerle(t, K(1, "rough guide"), 0.5)) }}>
        <Hap metin="AVERAGE = ROUGH GUIDE" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S23;
