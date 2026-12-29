// Sahne 42 — 150 pound örneği: tartı solda, sayı rozetleri sağda. Kadrandaki sahte rakamlar temiz kadranla örtülür.
import React from "react";
import { AbsoluteFill, Baslik, Hap, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <g transform="translate(744 712) rotate(-6)">
      <ellipse rx={120} ry={110} fill="#F4F2E8" stroke="#26221F" strokeWidth={5} />
      {Array.from({ length: 40 }, (_, i) => {
        const a = (i / 40) * Math.PI * 2, u = i % 5 === 0 ? 0.77 : 0.86;
        return <line key={i} x1={Math.cos(a) * 110 * u} y1={Math.sin(a) * 100 * u} x2={Math.cos(a) * 103} y2={Math.sin(a) * 94}
          stroke="#26221F" strokeWidth={i % 5 === 0 ? 4 : 2} />;
      })}
      <line x1={0} y1={0} x2={52} y2={-60} stroke="#26221F" strokeWidth={6} strokeLinecap="round" />
      <circle r={14} fill="#8C8A86" stroke="#26221F" strokeWidth={4} />
    </g>
  </svg>
);

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.15;
  const [sh, ah] = pop(t, K(0, "150 pound"), 0.5);
  const [sa, aa] = pop(t, K(1, "active"), 0.5);
  const [se, ae] = pop(t, K(1, "exercising"), 0.5);
  const hap = (x: number, y: number, sc: number, a: number, metin: string, renk: string) => (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: a, whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "#F5F4EA" }}>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [250, -80, 2200], [270, -50, 2130])} sinirla={false}>
        <Kadran />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={840} />
      {hap(1520, 200, sh, ah * (1 - ilerle(t, cik, 0.3)), "150 LB PERSON", RENK.lacivert)}
      <VurguRozet t={t} bas={K(0, "70 to")} bitis={cik} vurgu="70–80 g" not="protein a day, roughly" x={1520} y={310} genislik={520} boyut={124} />
      <Baslik t={t} bas={K(1, "same group")} metin="SAME GROUP:" x={1520} y={230} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "higher figure")} vurgu="≥ 1.2 g" not="per kg, at least the higher figure" x={1520} y={330} genislik={520}
        boyut={124} renk={RENK.yesil} />
      {hap(1520, 620, sa, aa, "ACTIVE", RENK.yesil)}
      {hap(1520, 710, se, ae, "EXERCISING", RENK.yesil)}
    </AbsoluteFill>
  );
};

export default S42;
