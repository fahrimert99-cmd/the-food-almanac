// Sahne 61 — küçük denemeler: mütevazı artış, havuzlanmış sonuç, sınırlar.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.2, b2 = c[2].bas - 0.2;
  const haplar = [
    { bas: K(2, "short"), metin: "MOSTLY SHORT", x: 760 },
    { bas: K(2, "many were small"), metin: "MANY SMALL", x: 1160 },
  ];
  return (
    <>
      <Kamera gorsel="tam/61" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "powder")} bitis={b2} capa={[640, 470]} konum={[260, 330]} metin="POWDER OR JUICE" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "memory")} bitis={b2} capa={[1620, 620]} konum={[1560, 420]} metin="MEMORY TESTS" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "small trials")} bitis={K(0, "modest") - 0.3} metin="SMALL TRIALS" x={960} y={140} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "modest")} bitis={b1} metin="A MODEST LIFT" x={960} y={140} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "pooled results")} bitis={b2} metin="POOLED RESULTS AGREE" x={960} y={120} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "word-type")} bitis={b2} metin="for word-type memory" x={960} y={190} hiza="orta" genislik={900} boyut={40} agirlik={800} />
      <Baslik t={t} bas={b2 + 0.2} metin="THE CATCH" x={960} y={130} boyut={104} renk={RENK.mercan} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 240, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={RENK.mercan} boyut={34} />
          </div>
        );
      })}
    </>
  );
};

export default S61;
