// Sahne 27 — 2025–2030 kılavuzu: g/kg ekseni; kişisel sayı sağlığa bağlı.
import React from "react";
import { ANTON, Baslik, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const X = (v: number) => 460 + ((v - 0.8) / 0.8) * 1000;
const Y = 190;

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = s.cumleler[1].bas;
  const cikis = sol(t, tSon - 0.2);
  const a = (bas: number) => eout(ilerle(t, bas, 0.6));
  const aE = a(K(0, "higher"));
  const p = a(K(0, "1.2"));
  const aMin = a(K(0, "older minimum"));
  const yazi = (renk: string, boyut: number) => ({ fontFamily: ANTON, fontSize: boyut, fill: renk });
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 0, 1840])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "Dietary Guidelines")} y={36} />}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: cikis }}>
        <line x1={X(0.8) - 40} x2={X(1.6) + 40} y1={Y} y2={Y} stroke={RENK.murekkep} strokeWidth={5} strokeLinecap="round" opacity={aE} />
        <line x1={X(1.2)} x2={X(1.2) + (X(1.6) - X(1.2)) * p} y1={Y} y2={Y} stroke={RENK.yesil} strokeWidth={20} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />
        <g opacity={p}>
          <circle cx={X(1.2)} cy={Y} r={16} fill={RENK.koyuYesil} />
          <circle cx={X(1.6)} cy={Y} r={16} fill={RENK.koyuYesil} />
          <text x={(X(1.2) + X(1.6)) / 2} y={Y - 34} textAnchor="middle" style={yazi(RENK.koyuYesil, 68)}>1.2–1.6 g/kg</text>
        </g>
        <g opacity={aMin}>
          <circle cx={X(0.8)} cy={Y} r={18} fill={RENK.mercan} />
          <text x={X(0.8)} y={Y - 34} textAnchor="middle" style={yazi(RENK.mercan, 56)}>0.8</text>
          <text x={X(0.8) + 40} y={Y - 42} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: RENK.lacivert }}>older minimum</text>
        </g>
        <text x={X(1.6) + 60} y={Y + 10} opacity={a(K(0, "adults"))} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.lacivert }}>adults</text>
      </svg>
      <Baslik t={t} bas={K(1, "own best number")} metin="YOUR OWN NUMBER" x={960} y={165} boyut={96} hiza="orta" renk={RENK.lacivert} />
      {[["health", "YOUR HEALTH", 430], ["kidneys", "ESPECIALLY KIDNEYS", 520]].map(([k, m, y]) => {
        const [sc, al] = pop(t, K(1, k as string), 0.5);
        return (
          <div key={m} style={{ position: "absolute", left: 250, top: y as number, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={m as string} renk={RENK.altin} boyut={28} />
          </div>
        );
      })}
    </>
  );
};

export default S27;
