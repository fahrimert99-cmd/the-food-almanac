// Sahne 13 — küçük ama gerçek: 150'lik LDL'de 5 puan yaklaşık %3.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 900, W = 900, Y = 590;

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t150 = K(1, "150"), t5 = K(1, "drop of 5"), t3 = K(1, "3 percent");
  const p = eout(ilerle(t, t150, 0.9));
  const p5 = eout(ilerle(t, t5, 0.6));
  const dilim = W * 5 / 150;
  const [sn, an] = pop(t, K(2, "nudge"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1800])} />
      <BaslikBlok t={t} bas={K(0, "real")} satirlar={b.satirlar} x={X} y={170} boyut={120} />
      {/* ölçekli çubuk: 150 puanın 5'i */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {p > 0 && <rect x={X} y={Y} width={W * p} height={86} rx={14} fill={RENK.lacivert} />}
        <rect x={X + W - dilim} y={Y} width={dilim} height={86} fill={RENK.altinAcik} opacity={p5} />
        <line x1={X + W - dilim / 2} y1={Y - 6} x2={X + W - dilim / 2} y2={Y - 6 - 40 * p5} stroke={RENK.altin} strokeWidth={5} opacity={p5} />
      </svg>
      <div style={{ position: "absolute", left: X + 28, top: Y + 22, fontFamily: INTER, fontWeight: 800, fontSize: 34, color: "#fff", opacity: p }}>LDL 150</div>
      <div style={{ position: "absolute", right: 1920 - X - W, top: Y - 100, fontFamily: ANTON, fontSize: 44, color: RENK.altin, opacity: p5 }}>–5 POINTS</div>
      <VurguRozet t={t} bas={t3} vurgu={b.vurgu!} not={b.not} x={X + 230} y={730} genislik={420} />
      <div style={{ position: "absolute", left: X + 520, top: 780, width: 380, boxSizing: "border-box", transform: `scale(${sn})`, opacity: an,
        textAlign: "center", background: RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`, borderRadius: 999, padding: "16px 10px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.koyuYesil }}>A GENTLE NUDGE</div>
    </>
  );
};

export default S13;
