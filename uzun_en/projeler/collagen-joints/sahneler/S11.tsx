// Sahne 11 — peptit düzeyi: 1–2 saatte tepe, 4. saatte yaklaşık yarısı (temsili eğri).
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X0 = 1150, X1 = 1810, YB = 810, YT = 500;
const xs = (h: number) => X0 + (h / 4.5) * (X1 - X0);
const ys = (v: number) => YB - v * (YB - YT);

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPep = K(0, "peptides"), tTepe = K(0, "peaked"), tDus = K(0, "fell"), tYari = K(0, "half"), tDort = K(0, "four hours");
  const aE = eout(ilerle(t, tPep - 0.3, 0.6));
  const p1 = eout(ilerle(t, tPep, 1.6));
  const p2 = eout(ilerle(t, tDus, 2.0));
  const aT = eout(ilerle(t, K(0, "one to two"), 0.4));
  const [sy, ay] = pop(t, tYari, 0.5);
  const yazi = { fontFamily: INTER, fontWeight: 800, fill: RENK.lacivert };
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "gelatin")} capa={[830, 330]} konum={[780, 130]} metin="GELATIN-BASED COLLAGEN" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "healthy volunteers")} bitis={K(0, "gelatin")} capa={[830, 330]} konum={[780, 130]} metin="HEALTHY VOLUNTEERS" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tTepe} satirlar={s.meta.baslik!.satirlar} x={1480} y={200} boyut={100} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aE }}>
        <rect x={X0 - 80} y={400} width={X1 - X0 + 130} height={525} rx={28} fill="#FCF8EC" stroke={RENK.altin} strokeWidth={3} />
        <polyline points={`${X0},${YT - 30} ${X0},${YB} ${X1},${YB}`} fill="none" stroke={RENK.murekkep} strokeWidth={4} />
        <text x={X0 - 30} y={(YB + YT) / 2} textAnchor="middle" transform={`rotate(-90 ${X0 - 30} ${(YB + YT) / 2})`} style={{ ...yazi, fontSize: 24 }}>peptides in blood</text>
        {[0, 1, 2, 4].map((h) => (
          <text key={h} x={xs(h)} y={YB + 40} textAnchor="middle" style={{ ...yazi, fontSize: 28 }}>{h} h</text>
        ))}
        <rect x={xs(1)} y={YT} width={xs(2) - xs(1)} height={YB - YT} fill={RENK.altin} opacity={0.18 * aT} />
        <path d={`M ${xs(0)} ${YB} C ${xs(0.5)} ${YB} ${xs(0.8)} ${ys(1)} ${xs(1.5)} ${ys(1)}`} fill="none" stroke={RENK.koyuYesil}
          strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
        {p2 > 0 && (
          <path d={`M ${xs(1.5)} ${ys(1)} C ${xs(2.4)} ${ys(1)} ${xs(3)} ${ys(0.55)} ${xs(4)} ${ys(0.5)}`} fill="none" stroke={RENK.koyuYesil}
            strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p2} />
        )}
        <line x1={xs(4)} y1={YB} x2={xs(4)} y2={ys(0.5)} stroke={RENK.mercan} strokeWidth={4} strokeDasharray="10 8"
          opacity={eout(ilerle(t, tDort, 0.4))} />
        <g transform={`translate(${xs(3.75)} ${ys(0.5) - 70}) scale(${sy})`} opacity={ay}>
          <text textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 54, fill: RENK.mercan }}>≈ HALF</text>
        </g>
        <text x={X1 + 20} y={905} textAnchor="end" style={{ ...yazi, fontSize: 20, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
      </svg>
    </>
  );
};

export default S11;
