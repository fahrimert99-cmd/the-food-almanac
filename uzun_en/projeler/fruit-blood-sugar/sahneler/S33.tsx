// Sahne 33 — porsiyon başına glisemik yük grafiği; her çubuk sayısı söylenince yükselir, 10 = düşük sınırı.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const X = 160, W = 1600, YB = 800, H = 380, MAKS = 14;

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  // karpuz önceki sahnede söylendi: baştan, soluk renkte durur
  const baslar = [K(0, "4,"), K(0, "5,"), K(0, "6."), 0.3, K(1, "11."), K(1, "13,")];
  const gw = W / g.cubuklar.length;
  const a = eout(ilerle(t, 0.15, 0.5));
  const pe = eout(ilerle(t, 0.5, 0.9));
  const ye = YB - (10 / MAKS) * H;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: X, top: 140, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={X - 4} y={214} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: X, top: 278, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={X - 10} x2={X + W + 10} y1={YB} y2={YB} stroke={RENK.murekkep} strokeWidth={4} />
        {g.cubuklar.map((c, i) => {
          const h = (c.deger / MAKS) * H * eout(ilerle(t, baslar[i], 0.8));
          return <rect key={i} x={X + gw * (i + 0.5) - 72} y={YB - h} width={144} height={h} rx={10}
            fill={i === 3 ? "#A9B79C" : c.deger <= 10 ? RENK.yesil : RENK.altin} />;
        })}
        <line x1={X} x2={X + W * pe} y1={ye} y2={ye} stroke={RENK.lacivert} strokeWidth={3} strokeDasharray="14 10" />
      </svg>
      <div style={{ position: "absolute", left: X, top: ye - 40, opacity: pe, fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>LOW: 10 OR LESS</div>
      {g.cubuklar.map((c, i) => {
        const cx = X + gw * (i + 0.5);
        const [sc, al] = pop(t, baslar[i], 0.5);
        const top = YB - (c.deger / MAKS) * H * eout(ilerle(t, baslar[i], 0.8));
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: cx, top: top - 92, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
              fontFamily: ANTON, fontSize: 72, lineHeight: "88px", color: RENK.lacivert, padding: "0 10px", background: "rgba(251,248,241,0.9)" }}>{c.metin}</div>
            <div style={{ position: "absolute", left: cx, top: YB + 18, transform: "translateX(-50%)", opacity: a, whiteSpace: "nowrap",
              fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>{c.etiket}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 896, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S33;
