// Sahne 19 — başlangıç LDL'si ~112; 2–3 puanlık düşüş bunun yaklaşık %2'si (oranlı çubuk).
import React from "react";
import { BaslikBlok, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1100, W = 740, Y = 700;

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const pc = eout(ilerle(t, K(0, "112"), 0.9));
  const tD = K(1, "A drop");
  const pd = eout(ilerle(t, tD, 0.6));
  const [sp, ap] = pop(t, K(1, "2 percent"), 0.5);
  const dil = W * (2.3 / 112);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [20, 70, 1760])} />
      <BaslikBlok t={t} bas={K(0, "participants")} satirlar={b.satirlar} x={1470} y={165} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "112")} vurgu={b.vurgu!} not={b.not} x={1470} y={370} genislik={420} boyut={130} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pc > 0 ? 1 : 0}>
          <rect x={X} y={Y} width={W * pc} height={74} rx={10} fill={RENK.lacivert} />
          <rect x={X + W - dil} y={Y} width={dil} height={74} fill={RENK.altin} opacity={pd} />
          <path d={`M ${X + W - dil / 2} ${Y - 8} l -12 -20 h 24 z`} fill={RENK.altin} opacity={pd} />
        </g>
      </svg>
      <div style={{ position: "absolute", right: 1920 - X - W, top: Y + 92, opacity: pd, fontFamily: INTER, fontWeight: 800, fontSize: 32,
        color: RENK.lacivert, whiteSpace: "nowrap" }}>DROP: 2–3 POINTS</div>
      <div style={{ position: "absolute", left: X, top: Y + 150, width: W, textAlign: "center", opacity: ap, transform: `scale(${sp})` }}>
        <span style={{ display: "inline-block", background: RENK.altin, color: "#fff", borderRadius: 999, padding: "10px 32px",
          fontFamily: INTER, fontWeight: 800, fontSize: 34 }}>ONLY ABOUT 2%</span>
      </div>
    </>
  );
};

export default S19;
