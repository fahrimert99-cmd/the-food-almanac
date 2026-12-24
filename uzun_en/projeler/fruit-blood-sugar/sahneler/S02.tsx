// Sahne 2 — tek bardak: "ters yöne" işaret eden popüler biçim.
import React from "react";
import { Baslik, Etiket, IkonYol, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sa, aa] = pop(t, K(0, "opposite"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [100, 60, 1720])}>
        <Etiket t={t} bas={K(0, "healthy-looking")} capa={[830, 480]} konum={[380, 560]} metin="LOOKS HEALTHY" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "popular")} metin="ONE POPULAR" x={380} y={250} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "way of having")} metin="WAY" x={380} y={358} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1520, top: 250, transform: `translateX(-50%) scale(${sa})`, opacity: aa,
        width: 170, height: 170, borderRadius: "50%", background: RENK.mercan, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ display: "flex", transform: "rotate(-90deg)" }}><IkonYol ad="ok" boyut={120} renk="#fff" kalinlik={6} /></span>
      </div>
      <Baslik t={t} bas={K(0, "opposite")} metin="THE OPPOSITE" x={1520} y={520} boyut={92} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "opposite") + 0.18} metin="WAY" x={1520} y={628} boyut={92} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S02;
