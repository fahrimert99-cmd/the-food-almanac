import React from "react";
import { Etiket, INTER, ANTON, Kamera, kameraYolu, kelimeZamani, RENK, SP, pop, BaslikBlok, Not, VurguRozet } from "../kutuphane";

const kart: React.CSSProperties = { position: "absolute", background: "#FCF8EC", borderRadius: 26,
  boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };
// Sahne 23 — günde her 50 g için göreli risk +%18. Kadrandaki sahte harfler temiz kadranla kapalı.
const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "3 slices") - 0.6, 0.55);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={674} cy={749} rx={68} ry={72} fill="#f7f6ee" stroke="#4a3d22" strokeWidth={2.5} />
          {Array.from({ length: 36 }, (_, i) => {
            const r = (i * Math.PI) / 18, k = i % 3 === 0 ? 0.76 : 0.86;
            return <line key={i} x1={674 + 63 * k * Math.cos(r)} y1={749 + 67 * k * Math.sin(r)} x2={674 + 63 * Math.cos(r)}
              y2={749 + 67 * Math.sin(r)} stroke="#222" strokeWidth={i % 3 === 0 ? 3 : 1.5} />;
          })}
          <path d="M674 749 L638 720 M674 749 L707 709" stroke="#1a1a1a" strokeWidth={6} strokeLinecap="round" />
          <circle cx={674} cy={749} r={9} fill="#1a1a1a" />
        </svg>
        <Etiket t={t} bas={K(0, "50 grams")} metin="50 GRAMS" capa={[640, 400]} konum={[820, 180]} renk={RENK.koyuYesil} bitis={K(1, "packaged") - 0.2} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "each")} satirlar={b.satirlar} x={1400} y={170} boyut={110} hiza="orta" />
      <Not t={t} bas={K(0, "a little under")} metin="a little under 2 ounces" x={1400} y={370} hiza="orta" genislik={800} boyut={38} />
      <VurguRozet t={t} bas={K(0, "18") - 0.1} vurgu={b.vurgu!} not={b.not} x={1400} y={450} genislik={620} boyut={150} renk={RENK.mercan} />
      <div style={{ ...kart, left: 1090, top: 750, width: 620, height: 180, opacity: al, transform: `scale(${sc})` }}>
        <svg width={260} height={180} style={{ position: "absolute", left: 20, top: 0 }}>
          {[0, 1, 2].map((i) => {
            const [si, ai] = pop(t, K(1, "3 slices") - 0.3 + i * 0.2, 0.4);
            return (
              <g key={i} opacity={ai} transform={`translate(${75 + i * 55} 90) scale(${si})`}>
                <ellipse rx={52} ry={44} fill="#e7a9a6" stroke="#8c4a48" strokeWidth={4} />
                <path d="M -28 -6 q 20 -18 46 -4 M -22 16 q 22 -8 42 4" stroke="#fbe6e2" strokeWidth={6} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
        </svg>
        <div style={{ position: "absolute", left: 300, top: 24, fontFamily: ANTON, fontWeight: 400, fontSize: 66, color: RENK.koyuYesil }}>≈ 3 SLICES</div>
        <div style={{ position: "absolute", left: 302, top: 116, fontSize: 28, fontWeight: 600 }}>of packaged turkey</div>
      </div>
    </>
  );
};
export default S23;
