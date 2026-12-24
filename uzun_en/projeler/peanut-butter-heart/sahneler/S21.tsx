// Sahne 21 — üçüncü olasılık: insanlar ve kayıtlar; beslenme anketleri kusurlu.
import React from "react";
import { BaslikBlok, Hap, INTER, IkonYol, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(1, "peanut butter habit"), 0.45);
  const [s2, a2] = pop(t, K(1, "peanut habit"), 0.45);
  const [sf, af] = pop(t, K(1, "food questionnaires"), 0.55);
  const [sk, ak] = pop(t, K(1, "far from perfect"), 0.45);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      <BaslikBlok t={t} bas={K(0, "the people")} satirlar={["PEOPLE", "+ RECORDS"]} x={70} y={160} boyut={100} />
      <div style={{ position: "absolute", left: 660, top: 140, opacity: a1, transform: `scale(${s1})` }}>
        <Hap metin="PEANUT BUTTER HABIT" renk={RENK.altin} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 760, top: 235, opacity: a2, transform: `scale(${s2})`, display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 52, color: RENK.mercan }}>≠</span>
        <Hap metin="PEANUT HABIT" renk={RENK.yesil} boyut={32} />
      </div>
      {/* temsili anket kâğıdı: sayı ve yazı yok */}
      <div style={{ position: "absolute", left: 1370, top: 125, width: 470, opacity: af, transform: `scale(${sf}) rotate(1.5deg)`,
        background: "#FFFDF6", border: `4px solid ${RENK.lacivert}`, borderRadius: 18, padding: "18px 28px 22px", boxSizing: "border-box",
        boxShadow: "0 14px 32px rgba(48,40,34,0.22)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: RENK.lacivert }}>FOOD QUESTIONNAIRE</div>
        {[250, 310, 200].map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 16 }}>
            <div style={{ width: 34, height: 34, border: `3px solid ${RENK.lacivert}`, borderRadius: 7, display: "flex",
              alignItems: "center", justifyContent: "center" }}>
              <span style={{ opacity: ak }}><IkonYol ad="soru" boyut={30} renk={RENK.mercan} /></span>
            </div>
            <div style={{ width: w, height: 12, borderRadius: 6, background: "#CFC8B6" }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 1605, top: 850, opacity: ak, transform: `translate(-50%, 0) scale(${sk})`, whiteSpace: "nowrap",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "14px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>
        FAR FROM PERFECT
      </div>
    </>
  );
};

export default S21;
