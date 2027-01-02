import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// aralık ekseni: 0..10 puan düşüş
const X = (v: number) => 1240 + v * 60;

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t8 = K(0, "eight trials"), t4 = K(1, "4 points"), tB = K(1, "uncertainty"), tAz = K(1, "almost nothing"), tN = K(1, "nearly 8");
  const [s8, a8] = pop(t, t8, 0.5);
  const aE = eout(ilerle(t, K(1, "Systolic"), 0.5));
  const pSol = eout(ilerle(t, tAz, 0.7)), pSag = eout(ilerle(t, tN, 0.7));
  const [s4, a4] = pop(t, t4, 0.5);
  const [sd, ad] = pop(t, K(2, "Diastolic"), 0.5);
  const a2 = eout(ilerle(t, K(2, "not clearly"), 0.5));
  const yazi = (v: number) => ({ fontFamily: INTER, fontWeight: 800, fontSize: v, fill: RENK.lacivert });
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "citrulline supplements")} capa={[420, 330]} konum={[780, 250]} renk={RENK.lacivert} metin="CITRULLINE SUPPLEMENTS" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2019")} />}
      <Baslik t={t} bas={tB} metin="WIDE UNCERTAINTY" x={1500} y={200} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1500, top: 280, transform: `translate(-50%,0) scale(${s8})`, opacity: a8, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30 }}>8 TRIALS POOLED</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aE}>
          <text x={1510} y={420} textAnchor="middle" style={yazi(28)}>systolic drop, mm Hg</text>
          <line x1={X(0)} x2={X(9)} y1={560} y2={560} stroke={RENK.murekkep} strokeWidth={4} />
          <line x1={X(0)} x2={X(0)} y1={540} y2={580} stroke={RENK.murekkep} strokeWidth={4} />
          <text x={X(0)} y={620} textAnchor="middle" style={yazi(28)}>0</text>
        </g>
        <g stroke={RENK.altin} strokeWidth={16} strokeLinecap="round">
          {pSol > 0 && <line x1={X(4)} x2={X(4) - (X(4) - X(0.25)) * pSol} y1={530} y2={530} />}
          {pSag > 0 && <line x1={X(4)} x2={X(4) + (X(7.8) - X(4)) * pSag} y1={530} y2={530} />}
        </g>
        <g opacity={a4}>
          <circle cx={X(4)} cy={530} r={24 * s4} fill={RENK.mercan} stroke="#fff" strokeWidth={5} />
          <text x={X(4)} y={492} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 52, fill: RENK.mercan }}>ABOUT 4</text>
        </g>
        <text x={X(0)} y={668} textAnchor="start" opacity={pSol} style={yazi(26)}>ALMOST NOTHING</text>
        <text x={X(7.8)} y={620} textAnchor="middle" opacity={pSag} style={yazi(28)}>NEARLY 8</text>
      </svg>
      <div style={{ position: "absolute", left: 1500, top: 740, width: 540, boxSizing: "border-box", transform: `translate(-50%,0) scale(${sd})`,
        opacity: ad, textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`, borderRadius: 26,
        padding: "16px 20px", height: 150 }}>
        <div style={{ fontFamily: ANTON, fontSize: 52, color: RENK.koyuYesil }}>DIASTOLIC</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, opacity: a2 }}>no clear change</div>
      </div>
    </>
  );
};

export default S16;
