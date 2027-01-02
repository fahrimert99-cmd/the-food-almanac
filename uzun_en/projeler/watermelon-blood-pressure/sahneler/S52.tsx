// Sahne 52 — günlük dalgalanma ve haftalar süren eğilim (şematik, sayısız).
import React from "react";
import {
  ANTON, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random,
} from "../kutuphane";

// Düz bir ortalama etrafında günlük sapmalar: düşüş ima edilmez
const N = 28;
const X0 = 1270, X1 = 1810, YO = 590;
const NOKTALAR = Array.from({ length: N }, (_, i) => [
  X0 + (i / (N - 1)) * (X1 - X0),
  YO + (i % 2 ? 1 : -1) * (25 + 70 * random(`s52-${i}`)),
]);

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bSek = K(0, "bounce"), bEgilim = K(1, "trend"), bDoktor = K(1, "doctor");
  const aP = eout(ilerle(t, K(0, "readings"), 0.5));
  const ilk = 7 * eout(ilerle(t, bSek, 1.4));
  const kalan = (N - 7) * eout(ilerle(t, K(1, "over weeks"), 1.2));
  const gorunen = ilk + kalan;
  const pc = eout(ilerle(t, bEgilim, 0.9));
  const [scD, aD] = pop(t, bDoktor, 0.55);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 40, 1920], [0, 60, 1860])}>
        {/* cihaz tuşu üstündeki sahte yazıyı örten yama */}
        <div style={{ position: "absolute", left: 310, top: 406, width: 60, height: 34, borderRadius: "50%",
          background: "radial-gradient(closest-side, rgb(167,175,167) 70%, rgba(167,175,167,0))" }} />
        <Etiket t={t} bas={K(0, "fruit")} bitis={bEgilim} capa={[400, 760]} konum={[300, 950 - 45]} metin="ONE WEEK OF FRUIT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "Look")} capa={[860, 640]} konum={[900, 150]} metin="WRITE IT DOWN" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1220, top: 190, width: 640, height: 600, opacity: aP, background: "#FCF8EC",
        border: `3px solid ${RENK.lacivert}`, borderRadius: 28, boxShadow: "0 14px 34px rgba(48,40,34,0.18)" }} />
      <div style={{ position: "absolute", left: 1270, top: 224, opacity: aP, fontFamily: ANTON, fontSize: 56, color: RENK.lacivert }}>
        {t < bEgilim ? "DAY TO DAY" : "TREND OVER WEEKS"}
      </div>
      <div style={{ position: "absolute", left: 1270, top: 312, opacity: aP, fontFamily: INTER, fontWeight: 800, fontSize: 24,
        letterSpacing: 3, color: RENK.gri }}>BLOOD PRESSURE · ILLUSTRATIVE</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aP}>
          <polyline points={`${X0 - 10},380 ${X0 - 10},730 ${X1 + 10},730`} fill="none" stroke={RENK.murekkep} strokeWidth={4} />
        </g>
        <polyline points={NOKTALAR.slice(0, Math.floor(gorunen)).map((p) => p.join(",")).join(" ")} fill="none"
          stroke={RENK.lacivert} strokeOpacity={0.35} strokeWidth={3} />
        {NOKTALAR.slice(0, Math.floor(gorunen)).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={8} fill={i < 7 ? RENK.mercan : RENK.lacivert} />
        ))}
        {pc > 0 && <line x1={X0} y1={YO} x2={X0 + (X1 - X0) * pc} y2={YO} stroke={RENK.altin} strokeWidth={11} strokeLinecap="round" />}
      </svg>
      <div style={{ position: "absolute", left: 1540, top: 830, transform: `translate(-50%, 0) scale(${scD})`, opacity: aD }}>
        <Hap metin="READ IT WITH YOUR DOCTOR" renk={RENK.yesil} boyut={30} />
      </div>
    </>
  );
};

export default S52;
