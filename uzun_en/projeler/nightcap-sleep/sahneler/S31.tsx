// Sahne 31 — oksijen, horlayanlar, uyku apnesi riski.
import React from "react";
import { ANTON, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDip = K(0, "dipped"), tSnor = K(1, "snorers"), tBig = K(1, "bigger rise"), t25 = K(2, "about a 25");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [20, 10, 1870], [70, 40, 1780])}>
        {/* yelpazeye benzeyen hatalı çizim kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 672, top: 60, width: 500, height: 280, background: kagit(1), boxShadow: `0 0 16px 12px ${kagit(1)}` }} />
        <div style={{ position: "absolute", left: 905, top: 330, width: 190, height: 22, background: kagit(1), boxShadow: `0 0 8px 5px ${kagit(1)}` }} />
        {/* horlama dalgaları */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {[0, 1, 2].map((i) => {
            const a = eout(ilerle(t, tSnor + i * 0.22, 0.4));
            const n = 0.75 + 0.25 * Math.sin(t * 4 - i);
            const r = 70 + i * 55;
            return <path key={i} d={`M ${790 - r * 0.7} ${400 - r * 0.7} Q ${790} ${400 - r * 1.3} ${790 + r * 0.7} ${400 - r * 0.7}`}
              fill="none" stroke={RENK.lacivert} strokeWidth={8} strokeLinecap="round" opacity={a * n} />;
          })}
        </svg>
        <Etiket t={t} bas={tDip} bitis={tSnor - 0.1} capa={[700, 480]} konum={[420, 270]} renk={RENK.altin} metin="OXYGEN: SLIGHT DIP" />
        <Etiket t={t} bas={tBig} bitis={c[2].bas - 0.1} capa={[900, 260]} konum={[1400, 230]} renk={RENK.altin} metin="SNORERS: BIGGER RISE" />
      </Kamera>
      <KaynakEtiketi t={t} bas={c[2].bas} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={t25} vurgu="≈ 25%" not="higher risk of sleep apnea" x={1420} y={130} genislik={440} boyut={120} renk={RENK.mercan} />
      {t >= K(2, "higher drinking") && (
        <div style={{ position: "absolute", left: 80, top: 190, opacity: eout(ilerle(t, K(2, "higher drinking"), 0.4)), fontFamily: ANTON, fontSize: 60, color: RENK.lacivert, lineHeight: 1.15 }}>
          HIGHER<br />DRINKING
        </div>
      )}
    </>
  );
};

export default S31;
