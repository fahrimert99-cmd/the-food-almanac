// Sahne 20 — katılımcılar. Kamera yakın: alttaki üç ayakkabı (kusur) kare dışında.
import React from "react";
import { eout, ilerle, INTER, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, RENK, SP, VurguRozet } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(0, "peripheral"), 0.5));
  const aN = eout(ilerle(t, K(0, "narrowed"), 0.6));
  const aL = eout(ilerle(t, K(0, "legs"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [430, 0, 1290], [465, 0, 1240])} />
      {/* alt kart: hastalık tanımı + temsili damar */}
      <div style={{ position: "absolute", left: 60, top: 690, width: 1240, height: 240, opacity: a, transform: `translateY(${(1 - a) * 16}px)`,
        background: "rgba(252,248,236,0.97)", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
        <div style={{ position: "absolute", left: 36, top: 30, fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.lacivert }}>
          PERIPHERAL ARTERY DISEASE
        </div>
        <div style={{ position: "absolute", left: 36, top: 100, opacity: aN, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.mercan }}>
          NARROWED ARTERIES
        </div>
        <div style={{ position: "absolute", left: 36, top: 150, opacity: aL, fontFamily: INTER, fontWeight: 600, fontSize: 30, color: RENK.lacivert }}>
          usually in the legs
        </div>
        <svg width={420} height={200} style={{ position: "absolute", left: 780, top: 16 }}>
          <path d={`M 10 40 C 120 40 140 ${40 + 42 * aN} 210 ${40 + 42 * aN} C 280 ${40 + 42 * aN} 300 40 410 40 L 410 150 C 300 150 280 ${150 - 42 * aN} 210 ${150 - 42 * aN} C 140 ${150 - 42 * aN} 120 150 10 150 Z`}
            fill="#F1C9BE" stroke={RENK.mercan} strokeWidth={6} />
          <text x={210} y={188} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 18, letterSpacing: 2, fill: "#585862" }}>ILLUSTRATIVE</text>
        </svg>
      </div>
      <VurguRozet t={t} bas={K(1, "three in four")} vurgu="≈ 3 IN 4" not="also had high blood pressure" x={1620} y={280} genislik={460} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S20;
