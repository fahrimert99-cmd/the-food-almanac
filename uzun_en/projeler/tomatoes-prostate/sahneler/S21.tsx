// Sahne 21 — karşı taraf: 2021 analizinde net bağlantı yok; şematik güven aralığı (sayısız).
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol, Hap } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[2].bas - 0.2;
  const [s1, a1] = pop(t, K(1, "10 forward"), 0.5);
  const [s2, a2] = pop(t, K(1, "follow people"), 0.5);
  const [s3, a3] = pop(t, K(1, "no statistically"), 0.5);
  const pE = eout(ilerle(t, gecis, 0.6));
  const pN = eout(ilerle(t, K(2, "slightly toward"), 0.7));
  const pA = eout(ilerle(t, K(2, "chance"), 0.9));
  const X = 1470, Y = 640;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(1, "tomatoes")} capa={[560, 500]} konum={[230, 200]} metin="TOMATOES" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "other side")} satirlar={["NOT ALL", "AGREE"]} x={1470} y={190} boyut={110} hiza="orta" />
      {[{ sc: s1, al: a1, m: "ONLY 10 STUDIES", r: RENK.altin, y: 450 }, { sc: s2, al: a2, m: "FOLLOWED OVER TIME", r: RENK.yesil, y: 540 },
        { sc: s3, al: a3, m: "NO CLEAR LINK", r: RENK.mercan, y: 630 }].map((h) => (
        <div key={h.m} style={{ position: "absolute", left: 1470, top: h.y, opacity: h.al * sol(t, gecis - 0.3),
          transform: `translate(-50%,0) scale(${h.sc})` }}>
          <Hap metin={h.m} renk={h.r} boyut={32} />
        </div>
      ))}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pE} fontFamily={INTER} fontWeight={800}>
          <line x1={X - 380} x2={X + 380} y1={Y} y2={Y} stroke={RENK.murekkep} strokeWidth={4} />
          <line x1={X} x2={X} y1={Y - 90} y2={Y + 60} stroke={RENK.murekkep} strokeWidth={3} strokeDasharray="10 8" />
          <text x={X} y={Y + 100} textAnchor="middle" fontSize={26} fill={RENK.lacivert}>NO DIFFERENCE</text>
          <text x={X - 380} y={Y + 52} fontSize={24} fill={RENK.koyuYesil}>← LOWER RISK</text>
          <text x={X + 380} y={Y + 52} textAnchor="end" fontSize={24} fill={RENK.mercan}>HIGHER RISK →</text>
          <line x1={X - 80 - 220 * pA} x2={X - 80 + 220 * pA} y1={Y - 46} y2={Y - 46} stroke={RENK.altin} strokeWidth={10} strokeLinecap="round" />
          <circle cx={X - 80 * pN} cy={Y - 46} r={18 * pN} fill={RENK.lacivert} />
          <g opacity={pN}><text x={X - 90} y={Y - 90} textAnchor="middle" fontSize={28} fill={RENK.lacivert}>ESTIMATE</text></g>
          <g opacity={pA}><text x={X + 30} y={Y + 156} textAnchor="middle" fontSize={28} fill={RENK.altin}>RANGE OF CHANCE CROSSES THE LINE</text></g>
          <text x={X} y={Y + 210} textAnchor="middle" fontSize={22} letterSpacing={4} fill={RENK.gri}>ILLUSTRATIVE</text>
        </g>
      </svg>
    </>
  );
};

export default S21;
