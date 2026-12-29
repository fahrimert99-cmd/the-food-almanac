// Sahne 31 — kısa, küçük çalışmalar; tansiyon ölçüldü, kalp krizi/inme gösterilmedi.
import React from "react";
import { Hap, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "short"), metin: "SHORT", x: 420 },
    { bas: K(0, "small"), metin: "SMALL", x: 720 },
    { bas: K(0, "doses"), metin: "DOSES VARIED", x: 1090 },
  ];
  const iki = K(1, "These trials");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1790])} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 190, opacity: al * sol(t, iki - 0.1),
            transform: `translate(-50%, 0) scale(${sc})` }}>
            <Hap metin={h.metin} renk={RENK.altin} boyut={36} />
          </div>
        );
      })}
      <Liste t={t} x={170} y={90} boyut={44} genislik={1140} isaret="onay" ogeler={[
        { bas: K(1, "measured"), metin: "MEASURED: BLOOD PRESSURE" },
      ]} />
      <Liste t={t} x={170} y={200} boyut={44} genislik={1140} isaret="carpi" ogeler={[
        { bas: K(2, "don't show"), metin: "NOT SHOWN: FEWER HEART ATTACKS", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={170} y={290} boyut={44} genislik={1140} isaret="carpi" ogeler={[
        { bas: K(2, "strokes"), metin: "NOT SHOWN: FEWER STROKES", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S31;
