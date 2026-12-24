// Sahne 38 — içmek ve çiğnemek: 11× hızlı; saat kadranındaki bozuk rakamlar temiz çizimle örtülür.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Panel, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const CX = 889, CY = 660;
// elma diliminin ve sapının kadranın önünde kalan kısmı (maske)
const ELMA = "600,520 690,590 745,570 800,610 832,668 880,720 878,745 862,770 815,775 790,830 600,830";

const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <mask id="elmaDisi" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
        <rect width={1920} height={1080} fill="#fff" />
        <polygon points={ELMA} fill="#000" />
      </mask>
    </defs>
    <g mask="url(#elmaDisi)">
      <ellipse cx={CX} cy={CY} rx={128} ry={136} fill="#F1E9D2" />
      {Array.from({ length: 12 }, (_, i) => {
        const r = (i * Math.PI) / 6;
        return <line key={i} x1={CX + 100 * Math.sin(r)} y1={CY - 106 * Math.cos(r)} x2={CX + 117 * Math.sin(r)} y2={CY - 124 * Math.cos(r)}
          stroke="#3A342C" strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />;
      })}
      <path d={`M ${CX - 42} ${CY - 62} L ${CX} ${CY} L ${CX + 100} ${CY - 40}`} fill="none" stroke="#24201C" strokeWidth={7} strokeLinecap="round" />
      <circle cx={CX} cy={CY} r={11} fill="#24201C" />
    </g>
  </svg>
);

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const [sc, al] = pop(t, K(0, "less full"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 25, 1820])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "juice")} capa={[400, 420]} konum={[680, 150]} metin="JUICE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "whole apples")} capa={[690, 500]} konum={[940, 245]} metin="WHOLE APPLE" renk={RENK.yesil} />
      </Kamera>
      {/* görseldeki açık renkli dikdörtgen leke */}
      <Panel a={1} taraf="sag" genislik={820} opak={1} />
      <BaslikBlok t={t} bas={K(0, "swallowed") - 0.2} satirlar={b.satirlar} x={1540} y={270} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "11")} vurgu={b.vurgu!} not={b.not} x={1540} y={370} boyut={160} genislik={440} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1540, top: 700, opacity: al, transform: `translateX(-50%) scale(${sc})`, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "14px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, color: RENK.murekkep }}>FELT LESS FULL</div>
    </>
  );
};

export default S38;
