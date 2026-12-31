import React from "react";
import { Baslik, Kamera, Ortu, GorselKart, RENK, INTER, ANTON, SP, eout, ilerle, kameraYolu, kelimeZamani, sayac, sol } from "../kutuphane";

// Güç çok değişir: litrede yaklaşık 2'den 450 mg'a glisirizin (raporda anılan tarama).
const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = K(1, "anywhere") - 0.3;
  const aG = eout(ilerle(t, g, 0.6));
  const n2 = K(1, "2");
  const n450 = K(1, "450");
  const p = eout(ilerle(t, n450 - 0.1, 0.9));
  const x0 = 300, x1 = 1620, y = 600;
  const sayi: React.CSSProperties = { position: "absolute", top: y - 215, transform: "translateX(-50%)", fontFamily: ANTON, fontSize: 150, whiteSpace: "nowrap" };
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [0, 0, 1920])} />
      <Baslik t={t} bas={K(0, "Strength")} bitis={g} metin="STRENGTH VARIES A LOT" renk={RENK.lacivert} x={960} y={115} boyut={80} hiza="orta" />
      <div style={{ position: "absolute", left: 1610, top: 190, transform: "translateX(-50%)", whiteSpace: "nowrap", background: "#FCF8EC",
        border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 24,
        color: RENK.lacivert, opacity: eout(ilerle(t, K(1, "survey"), 0.5)) * sol(t, g) }}>A SURVEY CITED IN THAT REPORT</div>
      <Ortu a={0.96 * aG} />
      <div style={{ opacity: aG }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: ANTON, fontSize: 66, color: RENK.lacivert }}>
          GLYCYRRHIZIN IN LICORICE TEA
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 270, textAlign: "center", fontFamily: INTER, fontWeight: 500, fontSize: 30, color: RENK.gri }}>
          survey cited in the BMJ case report
        </div>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={x0} y1={y} x2={x1} y2={y} stroke={RENK.lacivert} strokeOpacity={0.18} strokeWidth={26} strokeLinecap="round" />
          <line x1={x0} y1={y} x2={x0 + (x1 - x0) * p} y2={y} stroke={RENK.altin} strokeWidth={26} strokeLinecap="round" />
          <circle cx={x0} cy={y} r={28} fill={RENK.koyuYesil} opacity={eout(ilerle(t, n2, 0.3))} />
          <circle cx={x0 + (x1 - x0) * p} cy={y} r={28} fill={RENK.mercan} opacity={eout(ilerle(t, n450 - 0.1, 0.3))} />
        </svg>
        <div style={{ ...sayi, left: x0, color: RENK.koyuYesil, opacity: eout(ilerle(t, n2, 0.3)) }}>≈ 2</div>
        <div style={{ ...sayi, left: x1 - 30, color: RENK.mercan, opacity: eout(ilerle(t, n450 - 0.1, 0.3)) }}>{sayac(t, n450 - 0.1, 450, 0.9)}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: y + 60, textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 44,
          color: RENK.lacivert, opacity: eout(ilerle(t, K(1, "milligrams"), 0.4)) }}>milligrams per liter</div>
      </div>
      <GorselKart t={t} bas={K(1, "licorice tea")} gorsel="tam/40" kirp={[180, 170, 1140, 890]} x={960} y={840} w={240} h={160} aci={-2} />
    </>
  );
};
export default S40;
