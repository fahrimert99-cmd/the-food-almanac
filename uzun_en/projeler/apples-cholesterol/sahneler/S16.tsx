// Sahne 16 — terazide elma: ağırlık, toplam lif ve çözünür pay.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Kadrandaki bozuk rakamlar temiz bir kadranla örtülür (görsel koordinatı)
const CX = 589, CY = 784;
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={CX} cy={CY} rx={162} ry={141} fill="#F8F5EA" stroke="#2A2620" strokeWidth={2.5} />
    {Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2, b = i % 4 === 0 ? 0.8 : 0.87;
      return <line key={i} x1={CX + Math.cos(a) * 152 * b} y1={CY + Math.sin(a) * 132 * b} x2={CX + Math.cos(a) * 152}
        y2={CY + Math.sin(a) * 132} stroke="#2A2620" strokeWidth={i % 4 === 0 ? 4 : 2} />;
    })}
    <line x1={CX - 14} y1={CY + 12} x2={CX + 104} y2={CY - 88} stroke="#1D1A16" strokeWidth={9} strokeLinecap="round" />
    <circle cx={CX} cy={CY} r={17} fill="#3A352C" />
    <circle cx={CX} cy={CY} r={6} fill="#B9B09A" />
    <ellipse cx={771} cy={891} rx={19} ry={17} fill="#A98F55" />
  </svg>
);

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tToplam = K(1, "8 and a half"), tCoz = K(1, "almost 4");
  const [sc, al] = pop(t, K(0, "340 grams"), 0.5);
  const pBar = eout(ilerle(t, tToplam + 0.3, 0.8));
  const pCoz = eout(ilerle(t, tCoz, 0.8));
  const X = 1040, W = 760;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 12, 1900], [30, 40, 1800])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "without the cores")} bitis={tCoz - 0.3} capa={[755, 420]} konum={[1020, 650]} metin="WEIGHED WITHOUT CORES" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "two apples")} satirlar={b?.satirlar ?? ["TWO APPLES"]} x={1420} y={190} boyut={110} hiza="orta" />
      <div style={{ position: "absolute", left: 1420, top: 270, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 34 }}>
        ≈ 340 g · 12 oz
      </div>
      <VurguRozet t={t} bas={tToplam} vurgu={b?.vurgu ?? "8.5 g"} not="FIBER" x={1420} y={390} boyut={130} genislik={420} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pBar}>
          <rect x={X} y={700} width={W * pBar} height={70} rx={14} fill={RENK.yesil} />
          <rect x={X} y={700} width={W * (4 / 8.5) * pCoz} height={70} rx={14} fill={RENK.altin} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: X, top: 790, opacity: pCoz, fontFamily: ANTON, fontSize: 48, color: RENK.altin }}>
        ALMOST 4 g SOLUBLE
      </div>
    </>
  );
};

export default S16;
