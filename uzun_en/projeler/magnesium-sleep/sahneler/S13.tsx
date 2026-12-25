// Sahne 13
import React from "react";
import { BaslikBlok, Kamera, VurguRozet, INTER, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Konumu x = orta, y = üst olan küçük hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.lacivert, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

// 0–30 dk ekseninde güven aralığı (7–27) ve tahmin (17)
const Aralik: React.FC<{ t: number; bas: number; nokta: number }> = ({ t, bas, nokta }) => {
  const a = eout(ilerle(t, bas, 0.5)), p = eout(ilerle(t, bas + 0.1, 1.0));
  const [sc, al] = pop(t, nokta, 0.5);
  if (a <= 0) return null;
  const x = (m: number) => 1150 + (m / 30) * 660;
  const yazi = { fontFamily: INTER, fontWeight: 800, fill: RENK.lacivert };
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
      <line x1={x(0)} x2={x(30)} y1={720} y2={720} stroke={RENK.murekkep} strokeWidth={4} />
      {[0, 10, 20, 30].map((m) => (
        <g key={m}>
          <line x1={x(m)} x2={x(m)} y1={710} y2={730} stroke={RENK.murekkep} strokeWidth={4} />
          <text x={x(m)} y={766} textAnchor="middle" style={{ ...yazi, fontSize: 24 }}>{m}</text>
        </g>
      ))}
      <rect x={x(17) - (x(17) - x(7)) * p} y={702} width={(x(27) - x(7)) * p} height={36} rx={18} fill={RENK.yesil} opacity={0.55} />
      <circle cx={x(17)} cy={720} r={22 * sc} opacity={al} fill={RENK.koyuYesil} stroke="#fff" strokeWidth={5} />
      <text x={x(7)} y={680} textAnchor="middle" opacity={p} style={{ ...yazi, fontSize: 32 }}>7</text>
      <text x={x(27)} y={680} textAnchor="middle" opacity={p} style={{ ...yazi, fontSize: 32 }}>27</text>
      <text x={x(15)} y={808} textAnchor="middle" style={{ ...yazi, fontWeight: 500, fontSize: 24 }}>minutes sooner than placebo</text>
    </svg>
  );
};

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAralik = K(1, "plausible range");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])} />
      <BaslikBlok t={t} bas={K(0, "fell asleep") - 0.1} satirlar={["ASLEEP", "SOONER"]} x={1480} y={170} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "17")} vurgu="≈17 MIN" not="sooner than placebo" x={1480} y={380} genislik={470} />
      <Aralik t={t} bas={tAralik} nokta={tAralik + 0.5} />
      <Cip t={t} bas={K(0, "two trials")} x={600} y={60} metin="2 TRIALS POOLED" boyut={28} />
      <Cip t={t} bas={K(1, "7")} x={1480} y={850} metin="95% CONFIDENCE RANGE" renk={RENK.altin} boyut={26} />
    </>
  );
};

export default S13;
