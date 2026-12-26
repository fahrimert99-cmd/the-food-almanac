// Sahne 10 — 12 yıllık izlem: sağdaki boş kâğıtta zaman çizelgesi, sonra ileriye dönük izlem.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(2, "because") - 0.3;
  const yillar = [
    { y: 450, ad: "1986", alt: "QUESTIONNAIRE", bas: K(0, "1986") },
    { y: 570, ad: "1990", alt: "QUESTIONNAIRE", bas: K(0, "1990") },
    { y: 690, ad: "1994", alt: "QUESTIONNAIRE", bas: K(0, "1994") },
    { y: 840, ad: "1998", alt: "PROSTATE CANCER TRACKED", bas: K(1, "early 1998") },
  ];
  const aC = sol(t, degis);
  const pIz = eout(ilerle(t, K(1, "tracked"), 1.8));
  const tAnı = K(2, "memories");
  return (
    <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [30, 14, 1870], [70, 30, 1810])}>
      <Etiket t={t} bas={K(0, "food")} bitis={degis} capa={[400, 560]} konum={[330, 120]} metin="FOOD QUESTIONNAIRES" renk={RENK.altin} />
      <BaslikBlok t={t} bas={0.2} satirlar={["12 YEARS", "OF FOLLOW-UP"]} x={1500} y={170} boyut={92} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aC }}>
        <line x1={1280} y1={450} x2={1280} y2={450 + 240 * eout(ilerle(t, K(0, "1986"), K(0, "1994") - K(0, "1986")))} stroke={RENK.lacivert} strokeWidth={6} />
        <line x1={1280} y1={690} x2={1280} y2={690 + 150 * pIz} stroke={RENK.mercan} strokeWidth={6} strokeDasharray="12 10" />
      </svg>
      {yillar.map((v, i) => {
        const [sc, al] = pop(t, v.bas, 0.5);
        return (
          <div key={v.ad} style={{ position: "absolute", left: 1262, top: v.y - 34, display: "flex", alignItems: "center", gap: 24,
            opacity: al * aC, transform: `scale(${sc})`, transformOrigin: "18px 50%" }}>
            <span style={{ width: 36, height: 36, borderRadius: "50%", background: i === 3 ? RENK.mercan : RENK.altin, flex: "none" }} />
            <span style={{ fontFamily: ANTON, fontSize: 58, lineHeight: "68px", color: RENK.lacivert }}>{v.ad}</span>
            <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, width: 250, lineHeight: 1.25, color: RENK.murekkep }}>{v.alt}</span>
          </div>
        );
      })}
      {[
        { y: 500, bas: degis + 0.3, ad: "FOLLOWED FORWARD", alt: "from before any illness", iyi: true },
        { y: 710, bas: tAnı, ad: "MEMORIES", alt: "formed after an illness", iyi: false },
      ].map((k) => {
        const a = eout(ilerle(t, k.bas, 0.5));
        return (
          <div key={k.ad} style={{ position: "absolute", left: 1210, top: k.y - 70, width: 590, height: 150, opacity: a,
            transform: `translateX(${(1 - a) * 30}px)`, border: `4px solid ${k.iyi ? RENK.yesil : RENK.mercan}`, borderRadius: 24,
            boxSizing: "border-box", padding: "24px 20px 0 140px" }}>
            <div style={{ fontFamily: ANTON, fontSize: 46, lineHeight: "56px", color: RENK.lacivert, whiteSpace: "nowrap" }}>{k.ad}</div>
            <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 28, color: RENK.murekkep }}>{k.alt}</div>
          </div>
        );
      })}
      <Ikon t={t} bas={degis + 0.45} ad="onay" x={1280} y={505} boyut={84} />
      <Ikon t={t} bas={K(2, "don't have")} ad="carpi" x={1280} y={715} boyut={84} zemin={RENK.mercan} />
    </Kamera>
  );
};

export default S10;
