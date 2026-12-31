// Sahne 23 — 503 mg örneği: "reduced sodium" hâlâ yaklaşık 377 mg olabilir.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])} />
      <Cip t={t} bas={K(0, "example")} metin="AN EXAMPLE" renk={RENK.altin} x={960} y={70} />
      <VurguRozet t={t} bas={K(1, "503")} vurgu="503 MG" not="regular serving" x={595} y={110} renk={RENK.lacivert} genislik={430} />
      <VurguRozet t={t} bas={K(1, "377")} vurgu="≈377 MG" not="reduced sodium" x={1345} y={110} renk={RENK.altin} genislik={430} />
      <Cip t={t} bas={K(2, "more than")} metin="377 MG: MORE THAN THE RINSED BEANS IN THE TEST" renk={RENK.mercan} x={960} y={920} />
    </>
  );
};

export default S23;
