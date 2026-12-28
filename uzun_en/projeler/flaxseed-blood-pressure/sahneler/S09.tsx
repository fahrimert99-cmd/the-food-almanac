// Sahne 9 — tansiyonun iki sayısı: kalp atarken (üst) ve atımlar arasında dinlenirken (alt).
import React from "react";
import { Baslik, INTER, ANTON, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; alt: number; ust: string; metin: string; renk: string; y: number }> = ({
  t, bas, alt, ust, metin, renk, y,
}) => {
  const [sc, al] = pop(t, bas, 0.55);
  const [, al2] = pop(t, alt, 0.45);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1550, top: y, width: 520, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "10px 0 16px", textAlign: "center",
      boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 62, color: renk, lineHeight: 1.2 }}>{ust}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, opacity: al2 }}>{metin}</div>
    </div>
  );
};

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAtim = K(1, "heart beats"), tDin = K(2, "rests");
  // kalp atarken halka yayılır; "dinlenme" gelince durur
  const faz = t > tAtim && t < tDin ? ((t - tAtim) % 0.85) / 0.85 : -1;
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 34, 1800])}>
        {/* kadrandaki bozuk rakamlar örtülür, ibre yeniden çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={1023} cy={500} r={136} fill="#F9F8F1" />
          <line x1={1045} y1={468} x2={962} y2={612} stroke="#24211f" strokeWidth={9} strokeLinecap="round" />
          <circle cx={1025} cy={500} r={16} fill="#8d8a84" stroke="#24211f" strokeWidth={4} />
          {faz >= 0 && (
            <circle cx={1505} cy={535} r={165 + 60 * faz} fill="none" stroke={RENK.mercan} strokeWidth={7} opacity={0.7 * (1 - faz)} />
          )}
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "numbers")} metin="TWO NUMBERS" x={960} y={130} boyut={88} renk={RENK.lacivert} hiza="orta" />
      <Kart t={t} bas={K(1, "top one")} alt={tAtim} ust="TOP NUMBER" metin="when your heart beats" renk={RENK.mercan} y={170} />
      <Kart t={t} bas={K(2, "bottom one")} alt={tDin} ust="BOTTOM NUMBER" metin="resting between beats" renk={RENK.koyuYesil} y={730} />
    </>
  );
};

export default S09;
