// Sahne 29 — uyku apnesi: duraklayan nefes ve gevşeyen boğaz kasları (şematik).
// tam/29 (kafatası kesiti, bozuk anatomi) kullanılmaz; 28'deki yatak odası sürer.
import React from "react";
import { BaslikBlok, INTER, Kamera, Panel, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const X0 = 940, X1 = 1800;

const Sema: React.FC<{ a: number; children: React.ReactNode }> = ({ a, children }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>{children}</svg>
);
const yazi = (boyut: number, renk: string): React.CSSProperties => ({ fontFamily: INTER, fontWeight: 800, fontSize: boyut, fill: renk, letterSpacing: 1.5 });

// nefes izi: normal dalgalar, sığlaşan dalgalar, düz çizgi, yeniden dalga
const nefes = (p: number) => {
  const out: string[] = [];
  for (let i = 0; i <= 200 * p; i++) {
    const u = i / 200;
    const g = u < 0.3 ? 1 : u < 0.48 ? 1 - (u - 0.3) / 0.18 * 0.7 : u < 0.76 ? 0 : 1;
    out.push(`${X0 + u * (X1 - X0)},${600 - Math.sin(u * Math.PI * 16) * 85 * g}`);
  }
  return out.join(" ");
};

// iki boğaz duvarı; k = daralma (0 açık, 1 gevşemiş)
const Bogaz: React.FC<{ cx: number; k: number }> = ({ cx, k }) => {
  const y0 = 500, y1 = 800, ara = 72 - 56 * k;
  const duvar = (yon: number) => `M ${cx + yon * 135} ${y0} L ${cx + yon * 72} ${y0} C ${cx + yon * 72} ${y0 + 90}, ${cx + yon * ara} ${y0 + 80}, ${cx + yon * ara} ${y0 + 150} ` +
    `C ${cx + yon * ara} ${y0 + 220}, ${cx + yon * 72} ${y0 + 210}, ${cx + yon * 72} ${y1} L ${cx + yon * 135} ${y1} Z`;
  return (
    <>
      {[-1, 1].map((yon) => <path key={yon} d={duvar(yon)} fill="#E3B4A8" stroke={RENK.murekkep} strokeWidth={4} strokeLinejoin="round" />)}
    </>
  );
};

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  const aNefes = eout(ilerle(t, K(0, "breathing") - 0.1, 0.4)) * (1 - ilerle(t, gec, 0.3));
  const p = ilerle(t, K(0, "breathing"), K(0, "stops") - K(0, "breathing") + 0.9);
  const aBogaz = eout(ilerle(t, c[1].bas, 0.5));
  const k = einout(ilerle(t, K(1, "relaxes"), 1.6));
  const aAcik = eout(ilerle(t, K(1, "airway"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [150, 80, 1640], [190, 100, 1580])} />
      <Panel a={0.97} taraf="sag" genislik={1250} opak={0.97} />
      <BaslikBlok t={t} bas={K(0, "That group") + 0.1} satirlar={s.meta.baslik?.satirlar ?? []} x={1370} y={180} boyut={96} hiza="orta" />
      <Sema a={aNefes}>
        <text x={X0} y={440} style={yazi(30, RENK.lacivert)}>SLEEP APNEA</text>
        <text x={X1} y={440} textAnchor="end" style={yazi(22, RENK.gri)}>ILLUSTRATIVE</text>
        <line x1={X0} x2={X1} y1={600} y2={600} stroke={RENK.murekkep} strokeOpacity={0.18} strokeWidth={3} strokeDasharray="8 10" />
        <polyline points={nefes(p)} fill="none" stroke={RENK.koyuYesil} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <text x={X0 + 0.39 * (X1 - X0)} y={750} textAnchor="middle" opacity={eout(ilerle(t, K(0, "slows"), 0.4))} style={yazi(40, RENK.altin)}>SLOWS</text>
        <text x={X0 + 0.63 * (X1 - X0)} y={750} textAnchor="middle" opacity={eout(ilerle(t, K(0, "stops"), 0.4))} style={yazi(40, RENK.mercan)}>OR STOPS</text>
      </Sema>
      <Sema a={aBogaz}>
        <text x={1370} y={420} textAnchor="middle" style={yazi(34, RENK.lacivert)}>ALCOHOL RELAXES THROAT MUSCLES</text>
        <Bogaz cx={1130} k={0} />
        <Bogaz cx={1610} k={k} />
        <text x={1370} y={665} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 70, fill: RENK.altin }}>→</text>
        <g opacity={aAcik}>
          <text x={1130} y={862} textAnchor="middle" style={yazi(34, RENK.koyuYesil)}>OPEN AIRWAY</text>
        </g>
        <text x={1610} y={862} textAnchor="middle" opacity={eout(ilerle(t, K(1, "open"), 0.4))} style={yazi(34, RENK.mercan)}>HARDER TO KEEP OPEN</text>
        <text x={1370} y={925} textAnchor="middle" style={yazi(22, RENK.gri)}>ILLUSTRATIVE</text>
      </Sema>
    </>
  );
};

export default S29;
