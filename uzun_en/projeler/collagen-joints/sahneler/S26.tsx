// Sahne 26 — diz anketi: kolajenle ağrı ~2 puan düştü, plasebo hafif kötüleşti; istatistiksel olarak anlamlı.
import React from "react";
import { BaslikBlok, INTER, ANTON, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Not panosunun boş kâğıdı üstünde temsili ok satırları
const Satir: React.FC<{ t: number; bas: number; y: number; ad: string; metin: string; renk: string; asagi: boolean; uzun: number }> = ({
  t, bas, y, ad, metin, renk, asagi, uzun,
}) => {
  const p = eout(ilerle(t, bas, 0.9));
  const a = eout(ilerle(t, bas, 0.4));
  const boy = uzun * p;
  const y0 = asagi ? y + 40 : y + 40 + uzun;
  const y1 = asagi ? y0 + boy : y0 - boy;
  const yon = asagi ? 1 : -1;
  return (
    <g opacity={a}>
      <text x={280} y={y} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, fill: RENK.lacivert }}>{ad}</text>
      <line x1={310} y1={y0} x2={310} y2={y1} stroke={renk} strokeWidth={18} strokeLinecap="round" />
      <polygon points={`${282},${y1} ${338},${y1} ${310},${y1 + 34 * yon}`} fill={renk} />
      <text x={366} y={y + 40 + uzun / 2 + 30} style={{ fontFamily: ANTON, fontSize: 44, fill: renk }}>{metin}</text>
    </g>
  );
};

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAnlamli = K(1, "statistically significant");
  const [sc, al] = pop(t, tAnlamli, 0.55);
  const aA = eout(ilerle(t, K(0, "knee questionnaire"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <text x={280} y={300} opacity={aA} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: "#6E6E78" }}>KNEE PAIN SCORE</text>
        <Satir t={t} bas={K(0, "pain fell")} y={380} ad="COLLAGEN" metin="≈ 2 POINTS" renk={RENK.yesil} asagi uzun={90} />
        <Satir t={t} bas={K(0, "placebo group")} y={600} ad="PLACEBO" metin="SLIGHTLY UP" renk={RENK.mercan} asagi={false} uzun={55} />
      </svg>
      <BaslikBlok t={t} bas={K(0, "pain fell")} satirlar={b.satirlar} x={1400} y={300} boyut={120} hiza="orta" />
      <div style={{ position: "absolute", left: 1400, top: 560, transform: `translate(-50%, 0) scale(${sc}) rotate(-3deg)`, opacity: al,
        border: `6px solid ${RENK.koyuYesil}`, borderRadius: 22, padding: "14px 32px", background: "#FCF8EC", whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 52, color: RENK.koyuYesil, textAlign: "center", lineHeight: 1.2 }}>
        STATISTICALLY<br />SIGNIFICANT
      </div>
      <BaslikBlok t={t} bas={K(1, "clear win")} satirlar={["LOOKED LIKE A CLEAR WIN"]} x={1400} y={830} boyut={52} hiza="orta" renkler={[RENK.altin]} />
    </>
  );
};

export default S26;
