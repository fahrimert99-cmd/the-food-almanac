// Sahne 32 — yumuşak peynirler de atılır; küf yüzeyin altında olabilir.
import React from "react";
import { Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sb, ab] = pop(t, K(0, "soft cheeses"), 0.5);
  const [sk, ak] = pop(t, K(2, "moisture"), 0.55);
  const pAlt = eout(ilerle(t, K(2, "below"), 0.9));
  const pBak = eout(ilerle(t, K(2, "bacteria"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 25, 1830])}>
        <Etiket t={t} bas={K(1, "cottage")} capa={[560, 420]} konum={[320, 200]} metin="COTTAGE CHEESE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "cream")} capa={[1220, 330]} konum={[1400, 180]} metin="CREAM CHEESE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "goat")} capa={[1430, 610]} konum={[1600, 850]} metin="FRESH GOAT CHEESE" renk={RENK.lacivert} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 90, transform: `translate(-50%, -50%) scale(${sb})`, opacity: ab,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "10px 36px", fontFamily: INTER, fontWeight: 800,
        fontSize: 42, letterSpacing: 3, whiteSpace: "nowrap" }}>SOFT CHEESES GO TOO</div>
      <div style={{ position: "absolute", left: 340, top: 700, width: 820, height: 240, opacity: ak, transform: `scale(${sk})`,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 24, boxShadow: "0 12px 30px rgba(48,40,34,0.3)" }}>
        <svg width={812} height={232} viewBox="0 0 812 232">
          <rect x={30} y={62} width={420} height={140} rx={16} fill="#F3E9C8" stroke={RENK.murekkep} strokeWidth={4} />
          <ellipse cx={240} cy={64} rx={56} ry={16} fill="#5F7F5A" />
          {Array.from({ length: 34 }, (_, i) => {
            const d = random(`d32-${i}`);
            const x = 240 + (random(`x32-${i}`) - 0.5) * (100 + 260 * d), y = 88 + d * 100;
            return <circle key={i} cx={x} cy={y} r={5} fill="#5F7F5A" opacity={eout(ilerle(pAlt, d * 0.7, 0.3))} />;
          })}
          <text x={476} y={84} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>MOISTURE</text>
          <text x={476} y={134} opacity={pAlt} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.koyuYesil }}>BELOW THE SURFACE</text>
          <text x={476} y={184} opacity={pBak} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.mercan }}>+ MAYBE BACTERIA</text>
          <text x={30} y={38} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 4, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      </div>
    </>
  );
};

export default S32;
