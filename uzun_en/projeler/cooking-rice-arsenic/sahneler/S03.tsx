// Sahne 3 — üstte üç vaat hapı; görsel biraz aşağı alınır.
import React from "react";
import { AbsoluteFill, INTER, Kamera, RENK, SP, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { m: "THE STEPS", x: 330, b: K(0, "the steps"), r: RENK.yesil },
    { m: "NUTRIENTS YOU GIVE UP", x: 838, b: K(0, "what nutrients"), r: RENK.altin },
    { m: "DOES IT MATTER FOR YOU?", x: 1490, b: K(0, "whether"), r: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/03" sinirla={false} pencere={kameraYolu(t, s.sure, [-60, -110, 2040], [-20, -90, 1960])} />
      {/* küçültülen görselin kenarı belli olmasın */}
      <AbsoluteFill style={{ background: `linear-gradient(to bottom, ${kagit(1)} 0px, ${kagit(1)} 108px, ${kagit(0)} 165px)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(to right, ${kagit(1)} 0px, ${kagit(1)} 70px, ${kagit(0)} 140px, ${kagit(0)} 1790px, ${kagit(1)} 1855px)` }} />
      {haplar.map((h, i) => {
        const [sc, al] = pop(t, h.b, 0.5);
        return (
          <div key={h.m} style={{ position: "absolute", left: h.x, top: 150, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
            display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${h.r}`,
            borderRadius: 999, padding: "12px 30px 12px 14px", fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert,
            boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
            <span style={{ width: 46, height: 46, borderRadius: "50%", background: h.r, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontSize: 26 }}>{i + 1}</span>
            {h.m}
          </div>
        );
      })}
    </>
  );
};

export default S03;
