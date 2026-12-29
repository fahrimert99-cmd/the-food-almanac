// Sahne 55 — 65 sonrası: buharı tütene kadar ısıt, açılmış paketi 3–5 günde bitir.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "after 65"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [20, 6, 1880], [70, 30, 1790])}>
        <Etiket t={t} bas={K(0, "heat deli meat")} capa={[690, 640]} konum={[350, 520]} metin="HEAT DELI MEAT" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(0, "steaming")} capa={[825, 270]} konum={[370, 270]} metin="UNTIL STEAMING" renk={RENK.altin} boyut={34} />
      </Kamera>
      <div style={{ position: "absolute", left: 260, top: 130, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="AFTER 65" renk={RENK.lacivert} boyut={46} />
      </div>
      <VurguRozet t={t} bas={K(0, "opened packages")} vurgu="3–5 DAYS" not="use opened packages within" x={1580} y={140} genislik={450} boyut={96} />
    </>
  );
};

export default S55;
