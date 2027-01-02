// Sahne 29
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, kameraYolu, RENK, SP, eout, ilerle, kelimeZamani, sol, KaynakEtiketi, VurguRozet } from "../kutuphane";

// sağ sütun bilgi kartı
const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; w: number; renk: string; ust: string; ana: string; bitis?: number; boyut?: number }> = ({
  t, bas, x, y, w, renk, ust, ana, bitis = 1e9, boyut = 54,
}) => {
  const p = eout(ilerle(t, bas, 0.5));
  const a = p * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", opacity: a, transform: `translateX(${(1 - p) * 30}px)`,
      background: "#FCF8EC", borderLeft: `12px solid ${renk}`, borderRadius: 18, padding: "16px 26px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 25, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: boyut, lineHeight: 1.15, color: renk }}>{ana}</div>
    </div>
  );
};

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ozut = K(0, "watermelon extract");
  const cik = ozut - 0.35;
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* manometre kadranındaki sahte rakamları temiz kadranla ört */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={254} cy={812} rx={65} ry={61} fill="#FBF9F3" stroke="#3a342e" strokeWidth={2} />
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            const r = i % 3 ? 0.86 : 0.76;
            return <line key={i} x1={254 + Math.cos(a) * 60 * r} y1={812 + Math.sin(a) * 56 * r} x2={254 + Math.cos(a) * 60}
              y2={812 + Math.sin(a) * 56} stroke="#3a342e" strokeWidth={2} />;
          })}
          <line x1={254} y1={812} x2={228} y2={852} stroke="#211d1a" strokeWidth={6} strokeLinecap="round" />
          <circle cx={254} cy={812} r={9} fill="#211d1a" />
        </svg>
        <Etiket t={t} bas={ozut} capa={[520, 640]} konum={[220, 320]} metin="EXTRACT" renk={RENK.lacivert} />
      </Kamera>
      <Kutu t={t} bas={K(0, "Florida")} bitis={cik} x={1180} y={230} w={700} renk={RENK.lacivert} ust="RESEARCHERS AT" ana="FLORIDA STATE" />
      <Kutu t={t} bas={K(0, "14")} bitis={cik} x={1180} y={420} w={700} renk={RENK.koyuYesil} ust="WITH OBESITY" ana="14 ADULTS" />
      <Kutu t={t} bas={K(0, "prehypertension")} bitis={cik} x={1180} y={610} w={700} renk={RENK.mercan} ust="AND" ana="PREHYPERTENSION OR STAGE 1" boyut={46} />
      <BaslikBlok t={t} bas={ozut} satirlar={s.meta.baslik!.satirlar} x={1530} y={200} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "6 grams")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1530} y={310} genislik={600} boyut={150} />
      <Kutu t={t} bas={K(1, "Over six weeks")} x={1180} y={600} w={700} renk={RENK.lacivert} ust="OVER" ana="6 WEEKS" />
      <Kutu t={t} bas={K(1, "fell")} x={1180} y={770} w={700} renk={RENK.yesil} ust="VS PLACEBO" ana="ARM + ANKLE PRESSURE ↓" boyut={48} />
      {/* kaynak sağ altta: sol üstte çizimin tepesine biniyor */}
      <div style={{ position: "absolute", left: 1180, top: 0, width: 740 }}><KaynakEtiketi t={t} bas={K(0, "2012")} metin={s.meta.etiket!} y={900} /></div>
    </>
  );
};
export default S29;
