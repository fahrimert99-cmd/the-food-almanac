// Sahne 46 — oruçsuz seçenek: tabak + dambıl üzerinde üç bileşen.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// dambıl uç kapağı ve plaka üzerindeki sahte rakamlar: temiz metal yüzeyle örtülür
const DambilYama: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <radialGradient id="metal46">
        <stop offset="0.6" stopColor="#B4B4AF" />
        <stop offset="1" stopColor="#B4B4AF" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx={1547} cy={845} rx={30} ry={34} fill="url(#metal46)" />
    <ellipse cx={1631} cy={822} rx={22} ry={27} fill="#C4C4BF" stroke="#33302C" strokeWidth={3} />
    <ellipse cx={1656} cy={750} rx={24} ry={48} fill="url(#metal46)" transform="rotate(12 1656 750)" />
  </svg>
);

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAlt = K(1, "reasonable alternative");
  const [sc, a] = pop(t, tAlt, 0.55);
  const [si, ai] = pop(t, K(1, "if weight loss"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <DambilYama />
        <Etiket t={t} bas={K(1, "reduction in calories")} capa={[560, 640]} konum={[260, 880]} metin="MODEST CALORIE CUT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "strength work")} capa={[1520, 700]} konum={[1610, 510]} metin="STRENGTH WORK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "enough protein")} capa={[860, 560]} konum={[270, 250]} metin="ENOUGH PROTEIN" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "don't have to fast")} bitis={tAlt - 0.15} metin="NO FASTING REQUIRED" x={780} y={130} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 780, top: 66, transform: `translate(-50%, 0) scale(${sc})`, opacity: a, whiteSpace: "nowrap" }}>
        <Hap metin="A REASONABLE ALTERNATIVE" renk={RENK.yesil} />
      </div>
      <div style={{ position: "absolute", left: 780, top: 148, transform: `translate(-50%, 0) scale(${si})`, opacity: ai, whiteSpace: "nowrap" }}>
        <Hap metin="IF WEIGHT LOSS MAKES SENSE" renk={RENK.lacivert} />
      </div>
    </>
  );
};

export default S46;
