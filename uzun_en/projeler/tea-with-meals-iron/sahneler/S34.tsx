// Sahne 34 — aneminin birçok nedeni: yaklaşık üçte biri besin eksikliği.
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 190, W = 1340, B = W / 3;

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = s.cumleler[1].bas - 0.2;
  const p0 = eout(ilerle(t, b1, 0.4));
  const p1 = eout(ilerle(t, K(1, "about a third"), 0.8));
  const p2 = eout(ilerle(t, K(2, "Kidney") - 0.1, 0.8));
  const demir = eout(ilerle(t, K(1, "iron is"), 0.4));
  const yazi: React.CSSProperties = { position: "absolute", top: 66, height: 96, display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: "#fff", whiteSpace: "nowrap" };
  const nedenler = [
    { m: "KIDNEY DISEASE", bas: K(2, "Kidney"), x: 480 },
    { m: "INFLAMMATION", bas: K(2, "inflammation"), x: 960 },
    { m: "UNEXPLAINED", bas: K(2, "unexplained"), x: 1440 },
  ];
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])} />
      <Baslik t={t} bas={K(0, "many causes")} bitis={b1} metin="ANEMIA HAS MANY CAUSES" x={960} y={115} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: X, top: 66, width: W, height: 96, borderRadius: 18, opacity: p0, background: "#E4DDCB",
        border: `3px solid ${RENK.lacivert}`, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: B * p1, background: RENK.yesil }} />
        <div style={{ position: "absolute", left: B, top: 0, bottom: 0, width: 2 * B * p2, background: RENK.lacivert }} />
      </div>
      <div style={{ ...yazi, left: X, width: B, opacity: p1 }}>
        <span>≈ 1/3 · MISSING NUTRIENTS</span>
        <span style={{ fontSize: 24, opacity: demir, color: "#FFF1C9" }}>IRON IS JUST ONE</span>
      </div>
      <div style={{ ...yazi, left: X + B, width: 2 * B, opacity: p2 }}>THE REST</div>
      {nedenler.map((n) => {
        const [sc, al] = pop(t, n.bas, 0.5);
        return (
          <div key={n.m} style={{ position: "absolute", left: n.x, top: 898, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
            background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
            fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{n.m}</div>
        );
      })}
    </>
  );
};

export default S34;
