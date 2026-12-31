// Sahne 42
import React from "react";
import { Hap, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Senkron hap (ekran koordinatı, x/y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30,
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

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [20, 10, 1880])} />
      <H t={t} bas={K(0, "very strict")} x={480} y={180} metin="VERY STRICT" renk={RENK.mercan} boyut={40} />
      <VurguRozet t={t} bas={K(0, "500")} vurgu="≈500" not="milligrams a day" x={960} y={50} boyut={96} genislik={360} />
      <H t={t} bas={K(0, "only a week")} x={1440} y={180} metin="ONLY A WEEK" renk={RENK.altin} boyut={40} />
      <Ikon t={t} bas={K(1, "evidence")} ad="onay" x={282} y={890} boyut={72} />
      <H t={t} bas={K(1, "evidence")} x={560} y={890} metin="SODIUM MATTERS" renk={RENK.yesil} boyut={36} />
      <Ikon t={t} bas={K(1, "not as a target")} ad="carpi" zemin={RENK.mercan} x={1220} y={890} boyut={72} />
      <H t={t} bas={K(1, "not as a target")} x={1470} y={890} metin="NOT A TARGET" renk={RENK.mercan} boyut={36} />
    </>
  );
};

export default S42;
