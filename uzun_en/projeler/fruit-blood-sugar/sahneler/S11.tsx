// Sahne 11 — takip 1984–2009, yaklaşık 12.200 tip 2 diyabet vakası; risk ile meyve sıklığı.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1500;

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas - 0.15;
  // zaman çizgisi 1984 -> 2009
  const p = eout(ilerle(t, K(0, "1984"), K(0, "2009") - K(0, "1984") + 0.6));
  const a = eout(ilerle(t, K(0, "follow-up"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(1, "each fruit")} capa={[430, 390]} konum={[250, 140]} metin="EACH FRUIT" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "follow-up")} metin="FOLLOW-UP" x={X} y={190} boyut={30} hiza="orta" renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(0, "1984")} metin="1984" x={X - 230} y={290} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "2009")} metin="2009" x={X + 230} y={290} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={a}>
          <line x1={X - 300} x2={X + 300} y1={400} y2={400} stroke={RENK.murekkep} strokeOpacity={0.18} strokeWidth={8} strokeLinecap="round" />
          <line x1={X - 300} x2={X - 300 + 600 * p} y1={400} y2={400} stroke={RENK.altin} strokeWidth={8} strokeLinecap="round" />
          <circle cx={X - 300 + 600 * p} cy={400} r={15} fill={RENK.altin} stroke="#fff" strokeWidth={4} />
        </g>
      </svg>
      <VurguRozet t={t} bas={K(0, "12,200")} vurgu="≈12,200" not="developed type 2 diabetes" x={X} y={460} genislik={500} renk={RENK.mercan} />
      {/* karşılaştırma: risk ile yeme sıklığı (yön oku yok, çift yönlü) */}
      <div style={{ position: "absolute", left: X, top: 730, transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 18 }}>
        {[{ bas: K(1, "that risk"), m: "RISK", r: RENK.mercan }, { bas: K(1, "how often"), m: "HOW OFTEN EATEN", r: RENK.yesil }].map((o, i) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <React.Fragment key={o.m}>
              {i > 0 && <span style={{ opacity: al, fontFamily: ANTON, fontSize: 40, color: RENK.altin }}>↔</span>}
              <Hap metin={o.m} renk={o.r} boyut={28} style={{ opacity: al, transform: `scale(${sc})`, whiteSpace: "nowrap" }} />
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S11;
