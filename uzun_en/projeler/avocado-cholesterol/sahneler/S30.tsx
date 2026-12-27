// Sahne 30 — sınırlılıklar ve finansman; gerçek mutfaklar bu kadar düzenli değil.
import React from "react";
import { Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { m: "SMALL", bas: K(0, "small") }, { m: "SHORT", bas: K(0, "short") },
    { m: "MOSTLY WHITE ADULTS", bas: K(0, "mostly") }, { m: "CONTROLLED FOOD", bas: K(0, "every bite") },
  ];
  const p = eout(ilerle(t, K(1, "also received"), 0.5));
  const [sk, ak] = pop(t, K(2, "Real kitchens"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [0, 0, 1900])} />
      <div style={{ position: "absolute", left: 1640, top: 880, transform: `translate(-50%,-50%) scale(${sk})`, opacity: ak }}>
        <Hap metin="REAL KITCHENS" renk={RENK.altin} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 108, display: "flex", justifyContent: "center", gap: 22 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return <div key={h.m} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={h.m} renk={RENK.mercan} boyut={30} /></div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 960, top: 196, transform: `translate(-50%, ${(1 - p) * -12}px)`, opacity: p, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 16, padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>
        Funding: Hass Avocado Board
      </div>
    </>
  );
};

export default S30;
