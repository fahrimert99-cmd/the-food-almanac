// Sahne 27 — karışık bulgular: kısa süreli düşüş, sürekli kullanımda kalıcı değil (temsili çizim).
import React from "react";
import { Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aG = eout(ilerle(t, K(1, "2021 study"), 0.5));
  const pDus = eout(ilerle(t, K(1, "brief drop"), 0.9));
  const pGeri = eout(ilerle(t, K(1, "did not last"), 0.9));
  const [sc, al] = pop(t, K(1, "did not last") + 0.2, 0.5);
  const [sk, ak] = pop(t, K(1, "continued use"), 0.5);
  const cizgi = (d: string, p: number) => (
    <path d={d} pathLength={1} fill="none" stroke={RENK.mercan} strokeWidth={10} strokeLinecap="round" strokeDasharray={1}
      strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />
  );
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "mixed")} metin="MIXED RESULTS" x={70} y={170} boyut={88} renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aG }}>
        <text x={90} y={250} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>uric acid</text>
        <polyline points="90,265 90,395 680,395" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
        <line x1={90} y1={290} x2={680} y2={290} stroke={RENK.gri} strokeWidth={3} strokeDasharray="10 10" />
        {cizgi("M100 290 C170 290 190 365 280 365", pDus)}
        {cizgi("M280 365 C370 365 390 290 500 290 L670 290", pGeri)}
        <rect x={470} y={337} width={200} height={42} rx={21} fill="#FCF6E6" stroke={RENK.altin} strokeWidth={3} />
        <text x={570} y={366} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 2, fill: RENK.altin }}>ILLUSTRATIVE</text>
      </svg>
      <div style={{ position: "absolute", left: 90, top: 425, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 1.5 }}>DID NOT LAST</div>
      <div style={{ position: "absolute", left: 90, top: 505, transform: `scale(${sk})`, transformOrigin: "0% 50%", opacity: ak,
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, color: RENK.murekkep, borderRadius: 999, padding: "8px 26px",
        fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, whiteSpace: "nowrap" }}>WITH CONTINUED USE</div>
    </>
  );
};

export default S27;
