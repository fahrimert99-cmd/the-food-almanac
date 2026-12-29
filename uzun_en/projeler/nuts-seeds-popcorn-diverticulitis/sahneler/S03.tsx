// Sahne 3 — sıradan günler ve hasta günler.
import React from "react";
import { ANTON, Baslik, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gunler = [
    { bas: K(0, "ordinary days"), metin: "ORDINARY DAYS", x: 540, renk: RENK.yesil },
    { bas: K(0, "sick days"), metin: "SICK DAYS", x: 1390, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={960} y={80} boyut={32} renk={RENK.altin} hiza="orta" font="inter" aralik={8} />
      <Baslik t={t} renk={RENK.lacivert} bas={K(0, "what to eat")} metin="WHAT TO EAT" x={960} y={185} boyut={110} hiza="orta" />
      {gunler.map((g) => {
        const [sc, al] = pop(t, g.bas, 0.5);
        return (
          <div key={g.metin} style={{ position: "absolute", left: g.x, top: 868, transform: `translate(-50%, -50%) scale(${sc})`,
            opacity: al, background: g.renk, color: "#fff", borderRadius: 999, padding: "12px 40px", whiteSpace: "nowrap",
            fontFamily: ANTON, fontSize: 56, letterSpacing: 2 }}>{g.metin}</div>
        );
      })}
    </>
  );
};

export default S03;
