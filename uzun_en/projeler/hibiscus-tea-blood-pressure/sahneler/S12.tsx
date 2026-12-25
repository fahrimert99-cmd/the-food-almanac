// Sahne 12 — tedavi hedefi; çay tek başına yetmez; tek ölçüm yerine ortalama (temsili).
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Ortu, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const NOKTALAR = [520, 440, 560, 480, 590, 500, 540, 470];

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tOrt = c[2].bas - 0.2;
  const [sc, al] = pop(t, K(0, "treatment goal"), 0.5);
  const pSayi = eout(ilerle(t, K(0, "below"), 0.4));
  const o = eout(ilerle(t, tOrt, 0.6));
  const pTek = eout(ilerle(t, K(2, "One reading"), 0.4));
  const pOrt = eout(ilerle(t, K(2, "average"), 1.0));
  const ort = NOKTALAR.reduce((a, b) => a + b, 0) / NOKTALAR.length;
  const xx = (i: number) => 520 + i * 126;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* sağ alttaki imza kalıntısı örtülür */}
        <div style={{ position: "absolute", left: 1695, top: 885, width: 80, height: 50,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 60%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "tea alone")} bitis={tOrt} capa={[1390, 530]} konum={[1640, 90 + 40]} metin="TEA ALONE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "whole answer")} bitis={tOrt} capa={[480, 640]} konum={[230, 850]} metin="WALKING SHOES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "whole answer") + 0.2} bitis={tOrt} capa={[1130, 470]} konum={[960, 850]} metin="VEGETABLES" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 700, top: 40, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, tOrt),
        whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 28, background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`,
        borderRadius: 26, padding: "4px 36px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>TREATMENT GOAL</span>
        <span style={{ opacity: pSayi, fontFamily: ANTON, fontSize: 84, color: RENK.koyuYesil }}>&lt;130/80</span>
      </div>
      {o > 0 && (
        <>
          <Ortu a={0.94 * o} />
          <Baslik t={t} bas={K(2, "One reading")} metin="ONE READING" x={960} y={220} boyut={96} hiza="orta" renk={RENK.mercan} />
          <Baslik t={t} bas={K(2, "average")} metin="AVERAGE OVER TIME" x={960} y={840} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={460} x2={1460} y1={670} y2={670} stroke={RENK.murekkep} strokeWidth={4} opacity={o} />
            {NOKTALAR.map((y, i) => (
              <circle key={i} cx={xx(i)} cy={y} r={i === 4 ? 22 : 17} fill={i === 4 ? RENK.mercan : RENK.lacivert}
                opacity={i === 4 ? pTek : eout(ilerle(t, K(2, "care team") + i * 0.12, 0.3))} />
            ))}
            <line x1={480} x2={480 + 960 * pOrt} y1={ort} y2={ort} stroke={RENK.yesil} strokeWidth={9} strokeDasharray="20 12" opacity={pOrt > 0 ? 1 : 0} />
          </svg>
          <div style={{ position: "absolute", left: 460, top: 690, opacity: o, fontFamily: INTER, fontWeight: 800, fontSize: 24,
            letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </>
      )}
    </>
  );
};

export default S12;
