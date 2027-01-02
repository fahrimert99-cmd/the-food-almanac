// Sahne 41 — büyük kâseler: on kâsenin potasyumu, böbrek yeterince atamazsa sorun.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "real problem"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "Ten cups")} capa={[420, 750]} konum={[200, 890]} metin="TEN CUPS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "kidneys")} capa={[1660, 560]} konum={[1630, 890]} metin="KIDNEYS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Bigger bowls")} metin="BIGGER BOWLS" x={64} y={105} boyut={90} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "add up")} metin="ADD UP" x={68} y={205} boyut={90} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "1,800")} vurgu="≈ 1,800 MG" not="potassium in ten cups" x={1510} y={112} boyut={82} genislik={450} />
      <div style={{ position: "absolute", left: 1110, top: 890, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="A REAL PROBLEM" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S41;
