import React from "react";
import { Baslik, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Üstte büyük başlık, altında derece çizgisi: fark edilir ama bunama değil
const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "noticeable"), 0.5);
  const [sc2, al2] = pop(t, K(1, "dementia"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [60, 30, 1820], [30, 14, 1880])} />
      <Baslik t={t} bas={K(0, "mild cognitive")} metin="MILD COGNITIVE IMPAIRMENT" x={960} y={110} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 960, top: 180, transform: "translateX(-50%)", display: "flex", gap: 24, whiteSpace: "nowrap" }}>
        {[["MEMORY", K(1, "memory")], ["THINKING", K(1, "thinking")]].map(([m, b]) => {
          const a = eout(ilerle(t, b as number, 0.4));
          return <div key={m as string} style={{ opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}><Hap metin={m as string} renk={RENK.altin} boyut={30} /></div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 80, top: 330, display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start" }}>
        <div style={{ opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}><Hap metin="NOTICEABLE" renk={RENK.yesil} boyut={44} /></div>
        <div style={{ opacity: al2, transform: `scale(${sc2})`, transformOrigin: "0 50%" }}><Hap metin="NOT DEMENTIA" renk={RENK.mercan} boyut={44} /></div>
      </div>
    </>
  );
};

export default S26;
