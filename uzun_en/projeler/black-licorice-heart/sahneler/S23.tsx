// Sahne 23 — en güçlü tepki veren çeyrekte kalp yükü belirteci; erken sinyal
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  const haplar = [
    { x: 420, ad: "SMALL TRIAL", bas: K(1, "small") },
    { x: 960, ad: "NOT BLINDED", bas: K(1, "people knew") },
    { x: 1500, ad: "EARLY SIGNAL", bas: K(1, "early signal") },
  ];
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(0, "heart workload")} bitis={gec} capa={[520, 420]} konum={[240, 250]} metin="HEART WORKLOAD ↑" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "eating")} capa={[540, 700]} konum={[260, 900]} metin="LICORICE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "quarter")} bitis={gec} metin="TOP QUARTER: STRONGEST HORMONE RESPONSE" x={960} y={100} boyut={62} hiza="orta" renk={RENK.lacivert} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.ad} style={{ position: "absolute", left: h.x, top: 110, opacity: al,
            transform: `translate(-50%,0) scale(${sc})` }}>
            <Hap metin={h.ad} renk={h.ad === "EARLY SIGNAL" ? RENK.mercan : RENK.altin} boyut={38} />
          </div>
        );
      })}
    </>
  );
};

export default S23;
