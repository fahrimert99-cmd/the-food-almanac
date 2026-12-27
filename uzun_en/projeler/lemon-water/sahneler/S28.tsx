// Sahne 28 — NIDDK: en önemli adım yeterli sıvı; günde 6–8 bardak.
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani,
  pop } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tOn = K(0, "most important"), tSix = K(1, "six to eight");
  const aT = eout(ilerle(t, tOn, 0.5));
  const aP = eout(ilerle(t, K(0, "prevent"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 30, 1920], [40, 70, 1800])}>
        <Etiket t={t} bas={K(0, "liquid")} capa={[330, 640]} konum={[280, 300]} metin="ENOUGH LIQUID" renk={RENK.lacivert} boyut={32} />
        <Etiket t={t} bas={K(0, "water")} capa={[680, 560]} konum={[760, 300]} metin="MAINLY WATER" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "National")} bitis={K(0, "drinking") - 0.3} metin="National Institute of Diabetes and Digestive and Kidney Diseases"
        x={1500} y={220} hiza="orta" genislik={760} boyut={40} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "drinking")} satirlar={b.satirlar} x={1500} y={190} boyut={108} hiza="orta" />
      <div style={{ position: "absolute", left: 1500, top: 280, width: 700, transform: `translate(-50%, ${(1 - aT) * 12}px)`, opacity: aT,
        textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 34, lineHeight: 1.35, color: RENK.lacivert }}>
        THE MOST IMPORTANT STEP
        <div style={{ opacity: aP, fontWeight: 500, fontSize: 30 }}>to prevent stones</div>
      </div>
      <VurguRozet t={t} bas={tSix} vurgu={b.vurgu!} not={b.not} x={1500} y={430} genislik={520} boyut={130} />
      {/* bardak sayacı: 6 dolu + 2 kesikli (6–8) */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 8 }, (_, i) => {
          const [sc, al] = pop(t, tSix + 0.15 + i * 0.16, 0.4);
          const x = 1174 + i * 93, y = 780;
          return (
            <g key={i} opacity={al} transform={`translate(${x} ${y}) scale(${sc})`}>
              <path d="M -30 -46 L 30 -46 L 22 46 L -22 46 Z" fill={RENK.kagitAcik} stroke={RENK.lacivert} strokeWidth={4}
                strokeDasharray={i >= 6 ? "9 7" : undefined} strokeLinejoin="round" />
              <path d="M -25 -16 L 25 -16 L 20 42 L -20 42 Z" fill="#9CC3D6" opacity={i >= 6 ? 0.4 : 0.9} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 1500, top: 860, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "a day"), 0.4)),
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: RENK.koyuYesil }}>A DAY</div>
    </>
  );
};

export default S28;
