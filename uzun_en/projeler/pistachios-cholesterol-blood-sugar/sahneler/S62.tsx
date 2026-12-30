// Sahne 62 — özet: kan şekerinde sonuçlar karışık.
import React from "react";
import { ANTON, INTER, BaslikBlok, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S62: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(1, "lower fasting levels"), 0.5);
  const [s2, a2] = pop(t, K(1, "no better"), 0.55);
  const pc = eout(ilerle(t, K(1, "small carbohydrate snack"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/62" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "blood sugar")} capa={[760, 420]} konum={[320, 300]} metin="BLOOD SUGAR" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "nighttime snack")} capa={[1330, 660]} konum={[1620, 850]} metin="NIGHTTIME SNACK" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "mixed")} satirlar={["MIXED", "RESULTS"]} x={1850} y={180} boyut={100} hiza="sag" />
      <div style={{ position: "absolute", left: 60, top: 540, transform: `scale(${s1})`, opacity: a1 }}>
        <Hap metin="SOME TRIALS:" renk={RENK.yesil} boyut={28} style={{ width: "fit-content" }} />
        <div style={{ height: 10 }} />
        <Hap metin="LOWER FASTING" renk={RENK.yesil} boyut={28} />
      </div>
      <div style={{ position: "absolute", left: 1670, top: 370, width: 400, transform: `translateX(-50%) scale(${s2})`, opacity: a2,
        textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "8px 14px 16px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 72, color: RENK.altin, lineHeight: 1.15 }}>NO BETTER</div>
        <div style={{ opacity: pc, fontFamily: INTER, fontWeight: 800, fontSize: 24, lineHeight: 1.3, color: RENK.lacivert }}>
          than a small<br />carbohydrate snack</div>
      </div>
    </>
  );
};

export default S62;
