// Sahne 22 — iki yatak = iki grup; ortalama puan iki grupta da 10.4'ten 6.6'ya iner.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, Not, Ortu, RENK, SP, BaslikBlok, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Y0 = 830, OLC = 38; // puan başına piksel

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tG = c[3].bas;
  const pG = eout(ilerle(t, tG - 0.2, 0.6));
  const p10 = eout(ilerle(t, K(3, "10.4"), 0.6)), p6 = eout(ilerle(t, K(3, "6.6"), 0.8));
  const [sf, af] = pop(t, K(3, "96"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "dummy pill")} capa={[610, 700]} konum={[280, 330]} renk={RENK.altin} metin="PLACEBO" bitis={tG - 0.3} />
        <Etiket t={t} bas={K(1, "as people taking")} capa={[1310, 700]} konum={[1650, 330]} renk={RENK.altin} metin="MAGNESIUM" bitis={tG - 0.3} />
      </Kamera>
      <div style={{ position: "absolute", left: 180, top: 110, width: 600, height: 120, borderRadius: 24, background: RENK.kagitAcik,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", opacity: eout(ilerle(t, K(0, "improved"), 0.3)) * sol(t, c[2].bas - 0.2) }} />
      <BaslikBlok t={t} bas={K(0, "improved")} satirlar={["BOTH IMPROVED"]} x={480} y={170} boyut={88} hiza="orta" bitis={c[2].bas - 0.2} />
      {/* düşük puan daha iyi */}
      {(() => {
        const [sc, al] = pop(t, K(2, "lower score"), 0.5);
        return (
          <div style={{ position: "absolute", left: 60, top: 160, transform: `scale(${sc})`, opacity: al * sol(t, tG - 0.3), background: RENK.kagitAcik,
            border: `4px solid ${RENK.yesil}`, borderRadius: 24, padding: "14px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 36,
            color: RENK.lacivert, whiteSpace: "nowrap" }}>LOWER SCORE = BETTER SLEEP ↓</div>
        );
      })()}
      <Ortu a={0.93 * pG} />
      {pG > 0 && (
        <div style={{ opacity: pG }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: ANTON, fontSize: 80, color: RENK.lacivert }}>AVERAGE SLEEP SCORE</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", fontFamily: INTER, fontWeight: 600, fontSize: 32, color: RENK.koyuYesil }}>lower means better sleep</div>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            {[{ x: 560, ad: "PLACEBO" }, { x: 1360, ad: "MAGNESIUM" }].map((g) => (
              <g key={g.ad}>
                <line x1={g.x - 240} x2={g.x + 240} y1={Y0} y2={Y0} stroke={RENK.murekkep} strokeWidth={4} />
                {[{ dx: -190, v: 10.4, p: p10, renk: RENK.gri, m: "10.4" }, { dx: 30, v: 6.6, p: p6, renk: RENK.yesil, m: "6.6" }].map((b) => (
                  <g key={b.m} opacity={b.p > 0 ? 1 : 0}>
                    <rect x={g.x + b.dx} y={Y0 - b.v * OLC * b.p} width={160} height={b.v * OLC * b.p} rx={10} fill={b.renk} />
                    <text x={g.x + b.dx + 80} y={Y0 - b.v * OLC * b.p - 18} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 68, fill: b.renk }}>{b.m}</text>
                  </g>
                ))}
                <text x={g.x} y={Y0 + 52} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, fill: RENK.lacivert }}>{g.ad}</text>
              </g>
            ))}
          </svg>
          <div style={{ position: "absolute", left: 960, top: 900, transform: `translate(-50%,0) scale(${sf})`, opacity: af, background: RENK.lacivert, color: "#fff",
            borderRadius: 999, padding: "8px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, whiteSpace: "nowrap" }}>96 OF 100 FINISHED</div>
        </div>
      )}
    </>
  );
};

export default S22;
