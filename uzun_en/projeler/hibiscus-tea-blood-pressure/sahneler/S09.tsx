// Sahne 9 — üst ve alt sayı; kadranın bozuk rakamları temiz kadranla örtülür.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={411} cy={427} rx={125} ry={106} fill="#F4F1E8" />
    {Array.from({ length: 28 }, (_, i) => {
      const a = (Math.PI * (135 + i * 10)) / 180, r = i % 3 === 0 ? 0.8 : 0.89;
      return <line key={i} x1={411 + Math.cos(a) * 118 * r} y1={427 + Math.sin(a) * 100 * r} x2={411 + Math.cos(a) * 112}
        y2={427 + Math.sin(a) * 95} stroke="#2b2622" strokeWidth={i % 3 === 0 ? 4 : 2} />;
    })}
    <line x1={368} y1={456} x2={484} y2={368} stroke="#7a2530" strokeWidth={7} strokeLinecap="round" />
    <circle cx={411} cy={425} r={14} fill="#B8934A" stroke="#4a3b20" strokeWidth={3} />
  </svg>
);

const Kart: React.FC<{ t: number; bas: number; altBas: number; y: number; renk: string; ust: string; ad: string; alt: string }> = ({
  t, bas, altBas, y, renk, ust, ad, alt,
}) => {
  const a = eout(ilerle(t, bas, 0.5)), b = eout(ilerle(t, altBas, 0.5));
  return (
    <div style={{ position: "absolute", left: 1080, top: y, width: 700, height: 190, opacity: a, transform: `translateX(${(1 - a) * 40}px)`,
      background: "#FCF8EC", borderLeft: `14px solid ${renk}`, borderRadius: 22, boxShadow: "0 10px 26px rgba(48,40,34,0.16)",
      padding: "18px 34px", boxSizing: "border-box", fontFamily: INTER }}>
      <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: 4, color: renk }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: 66, lineHeight: 1.2, color: RENK.lacivert }}>{ad}</div>
      <div style={{ fontWeight: 600, fontSize: 30, color: RENK.lacivert, opacity: b }}>{alt}</div>
    </div>
  );
};

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = eout(ilerle(t, K(2, "millimeters"), 0.5)), q = eout(ilerle(t, K(2, "points"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "pressure")} bitis={K(2, "Both") - 0.2} capa={[500, 520]} konum={[800, 640]} metin="ARTERY PRESSURE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "top number")} satirlar={["TOP AND", "BOTTOM"]} x={1080} y={170} boyut={96} />
      <Kart t={t} bas={K(0, "systolic")} altBas={K(0, "heart squeezes")} y={360} renk={RENK.mercan} ust="TOP NUMBER" ad="SYSTOLIC" alt="as the heart squeezes" />
      <Kart t={t} bas={K(1, "diastolic")} altBas={K(1, "heart rests")} y={575} renk={RENK.yesil} ust="BOTTOM NUMBER" ad="DIASTOLIC" alt="while the heart rests between beats" />
      <div style={{ position: "absolute", left: 1080, top: 795, width: 700, height: 130, opacity: p, background: RENK.lacivert, borderRadius: 22,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 26, color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
        <span>MILLIMETERS OF MERCURY</span>
        <span style={{ opacity: q, fontFamily: ANTON, fontWeight: 400, fontSize: 50, color: RENK.altinAcik }}>= POINTS</span>
      </div>
    </>
  );
};

export default S09;
