// Sahne 16 — sandalyeden kalkma testi: solda sandalye, sağda başlık + 30 sn'lik kronometre halkası.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const CX = 1500, CY = 690, R = 150;

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGain = K(0, "more gain"), tTest = K(0, "simple, practical"), tStand = K(0, "stand up"), tSn = K(0, "30 seconds");
  const [sc, al] = pop(t, K(0, "how many times") , 0.55);
  const p = einout(ilerle(t, tSn - 0.15, 1.0));
  const cevre = 2 * Math.PI * R;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [20, 14, 1870], [60, 40, 1780])}>
        <Etiket t={t} bas={tStand} capa={[610, 570]} konum={[960, 850]} metin="STAND UP" renk={RENK.yesil} />
        <Etiket t={t} bas={tSn} capa={[935, 430]} konum={[960, 180]} metin="TIMER" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: eout(ilerle(t, tGain, 0.4)), transform: `translateY(${(1 - eout(ilerle(t, tGain, 0.4))) * 12}px)`,
        position: "absolute", left: 1500, top: 140, marginLeft: -300, width: 600, display: "flex", justifyContent: "center" }}>
        <Hap metin="MORE GAIN WITH CREATINE" renk={RENK.yesil} />
      </div>
      <BaslikBlok t={t} bas={tTest} satirlar={s.meta.baslik!.satirlar} x={1500} y={300} boyut={108} hiza="orta" />
      <div style={{ position: "absolute", inset: 0, opacity: al, transform: `scale(${sc})`, transformOrigin: `${CX}px ${CY}px` }}>
        <svg width={1920} height={1080}>
          <circle cx={CX} cy={CY} r={R} fill={RENK.kagitAcik} stroke={RENK.lacivert} strokeOpacity={0.18} strokeWidth={20} />
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={RENK.altin} strokeWidth={20} strokeLinecap="round"
            strokeDasharray={`${cevre * p} ${cevre}`} transform={`rotate(-90 ${CX} ${CY})`} opacity={p > 0 ? 1 : 0} />
        </svg>
        <div style={{ position: "absolute", left: CX - R, width: 2 * R, top: CY - 98, textAlign: "center" }}>
          <div style={{ fontFamily: ANTON, fontSize: p > 0 ? 112 : 56, lineHeight: "140px", color: RENK.lacivert }}>
            {p > 0 ? Math.round(30 * p) : "STANDS"}
          </div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.koyuYesil }}>
            {p > 0 ? "SECONDS" : "HOW MANY?"}
          </div>
        </div>
      </div>
    </>
  );
};

export default S16;
