// Sahne 25 — etiketteki % Daily Value: %5 düşük, %20 yüksek; porsiyon boyutuna da bak.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (merkez x,y)
const Cip: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number; bitis?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(2, "serving size")} metin="SERVING SIZE" renk={RENK.altin} capa={[920, 780]} konum={[1230, 780]} />
        <Etiket t={t} bas={K(2, "whole can")} metin="WHOLE CAN" renk={RENK.lacivert} capa={[570, 580]} konum={[210, 700]} />
      </Kamera>
      <Baslik t={t} bas={K(0, "percent Daily")} metin="% DAILY VALUE" x={1420} y={170} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Cip t={t} bas={K(0, "back")} metin="ON THE BACK LABEL" renk={RENK.altin} x={1420} y={270} />
      <VurguRozet t={t} bas={K(1, "5 percent")} vurgu="5%" not="or less is LOW" x={1225} y={340} genislik={340} boyut={130} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(1, "20 percent")} vurgu="20%" not="or more is HIGH" x={1615} y={340} genislik={340} boyut={130} renk={RENK.mercan} />
      <Cip t={t} bas={K(2, "more than one")} metin="OFTEN MORE THAN ONE SERVING" renk={RENK.mercan} x={1440} y={660} />
    </>
  );
};

export default S25;
