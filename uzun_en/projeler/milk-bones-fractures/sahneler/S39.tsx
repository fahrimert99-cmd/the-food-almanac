// Sahne 39 — örnek gün: süt + yoğurt 700'ü geçer, diğer besinler hedefe yaklaştırır.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const X0 = 300, W = 1320, MAKS = 1300;
  const x = (mg: number) => X0 + (W * mg) / MAKS;
  const aC = eout(ilerle(t, K(1, "cup of milk"), 0.5));
  const p1 = eout(ilerle(t, K(1, "milk"), 0.8));
  const p2 = eout(ilerle(t, K(1, "yogurt"), 0.8));
  const [sc, al] = pop(t, K(1, "700"), 0.5);
  const aH = eout(ilerle(t, K(2, "closer"), 0.6));
  const ok = eout(ilerle(t, K(2, "closer"), 1.2));
  const yazi: React.CSSProperties = { position: "absolute", top: 857, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: "#fff", textAlign: "center" };
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(2, "Fish")} capa={[1600, 610]} konum={[1640, 340]} metin="FISH" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "greens")} capa={[900, 380]} konum={[560, 260]} metin="GREENS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Add up")} metin="ONE NORMAL DAY" x={960} y={140} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      {/* kalsiyum çubuğu: 1 bardak süt (~300) + yoğurt (~415) */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aC }}>
        <rect x={X0 - 20} y={760} width={W + 40} height={185} rx={24} fill={RENK.kagitAcik} opacity={0.96} />
        <rect x={X0} y={850} width={W} height={56} rx={14} fill="#E8E1D0" />
        <rect x={X0} y={850} width={(x(299) - X0) * p1} height={56} rx={14} fill={RENK.koyuYesil} />
        <rect x={x(299)} y={850} width={(x(714) - x(299)) * p2} height={56} fill={RENK.yesil} />
        <rect x={x(714)} y={850} width={(x(960) - x(714)) * ok} height={56} fill={RENK.altin} opacity={0.45} />
        <g opacity={aH}>
          {[1000, 1200].map((v) => (
            <line key={v} x1={x(v)} x2={x(v)} y1={838} y2={918} stroke={RENK.mercan} strokeWidth={5} strokeDasharray="10 7" />
          ))}
        </g>
      </svg>
      <div style={{ ...yazi, left: X0, width: x(299) - X0, opacity: p1 }}>MILK</div>
      <div style={{ ...yazi, left: x(299), width: x(714) - x(299), opacity: p2 }}>YOGURT</div>
      <div style={{ position: "absolute", left: x(714), top: 766, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 60, color: RENK.koyuYesil }}>700+ mg</div>
      <div style={{ position: "absolute", left: x(1100), top: 788, transform: "translateX(-50%)", opacity: aH, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.mercan }}>GOAL 1,000–1,200 mg</div>
    </>
  );
};

export default S39;
