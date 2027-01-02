// Sahne 7 — 300 °F üstünde hızlanır: tava + şematik termometre.
import React from "react";
import { Baslik, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1250, UST = 380, ALT = 720;

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t300 = K(0, "above");
  const a = eout(ilerle(t, K(0, "speeds up"), 0.6));
  const yukselis = 0.35 * einout(ilerle(t, K(0, "speeds up"), 1.0)) + 0.55 * einout(ilerle(t, t300, 1.4));
  const y300 = ALT - (ALT - UST) * 0.6;
  const a3 = eout(ilerle(t, t300, 0.5));
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [30, 55, 1770])} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(0, "National")} metin={s.meta.etiket} />}
      <Baslik t={t} bas={t300} metin="ABOVE 300 °F" x={1850} y={190} boyut={100} hiza="sag" renk={RENK.mercan} />
      <Not t={t} bas={K(0, "speeds up")} metin={s.meta.baslik!.not!} x={1850} y={270} hiza="sag" boyut={38} agirlik={800} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
        <rect x={X - 24} y={UST - 20} width={48} height={ALT - UST + 40} rx={24} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={5} />
        <circle cx={X} cy={ALT + 50} r={48} fill={RENK.mercan} stroke={RENK.lacivert} strokeWidth={5} />
        <rect x={X - 12} y={ALT - (ALT - UST) * yukselis} width={24} height={(ALT - UST) * yukselis + 30} fill={RENK.mercan} />
        <g opacity={a3}>
          <line x1={X - 50} x2={X + 120} y1={y300} y2={y300} stroke={RENK.lacivert} strokeWidth={5} strokeDasharray="14 9" />
          <text x={X + 140} y={y300 + 14} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 40, fill: RENK.lacivert }}>300 °F</text>
        </g>
        <text x={X + 75} y={ALT + 62} style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 2, fill: RENK.gri }}>ILLUSTRATIVE</text>
      </svg>
      {/* iki ayrı yöntem: ok yok, sıra ima edilmesin */}
      {[["grilling", "GRILLING", 1350], ["pan frying", "PAN FRYING", 1620]].map(([ifade, metin, x]) => {
        const [sc, al] = pop(t, K(0, ifade as string), 0.5);
        return (
          <div key={metin} style={{ position: "absolute", left: x as number, top: 890, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
            background: "#FCF8EC", border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "9px 26px", whiteSpace: "nowrap",
            fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{metin}</div>
        );
      })}
    </>
  );
};

export default S07;
