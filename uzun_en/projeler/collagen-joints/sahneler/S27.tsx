// Sahne 27 — 0–100 ağrı ölçeği: iki grup da iyileşti, fark anlamlı değil. Çubuklar sayıları söylenince yükselir.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "17") - 0.05, K(1, "22") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 0 ? RENK.koyuYesil : RENK.altin, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aAlt = eout(ilerle(t, K(0, "both groups"), 0.5));
  const [sIki, aIki] = pop(t, K(0, "both groups"), 0.5);
  const [sF, aF] = pop(t, K(2, "wasn't"), 0.55);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 120, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={K(0, "second pain scale")} metin={g.baslik.toUpperCase()} x={156} y={192} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 250, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 1760, top: 250, transform: `translate(-100%, 0) scale(${sIki})`, transformOrigin: "100% 50%",
        opacity: aIki, background: RENK.yesil, color: "#fff", borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, letterSpacing: 2, whiteSpace: "nowrap" }}>BOTH GROUPS IMPROVED</div>
      <CubukGrafik t={t} bas={K(0, "second pain scale")} cubuklar={cubuklar} x={180} y={450} w={1000} h={360} maks={26} />
      <div style={{ position: "absolute", left: 1500, top: 530, transform: `translate(-50%, 0) scale(${sF}) rotate(-3deg)`, opacity: aF,
        border: `6px solid ${RENK.mercan}`, borderRadius: 24, padding: "18px 34px", background: "#FCF8EC", fontFamily: ANTON,
        fontSize: 58, lineHeight: 1.2, color: RENK.mercan, textAlign: "center", whiteSpace: "nowrap" }}>
        DIFFERENCE<br />NOT STATISTICALLY<br />SIGNIFICANT
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 910, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S27;
