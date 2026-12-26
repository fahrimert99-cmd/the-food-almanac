// Sahne 8 — sofra: iki kişilik; araştırma ve tuz için etiket kontrolü.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tL = K(1, "label check");
  const [sc, al] = pop(t, K(1, "practical part"), 0.5);
  const tTuz = K(1, "watch your salt");
  const [sc2, al2] = pop(t, tTuz, 0.5);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "to you")} bitis={K(1, "In the practical") - 0.2} capa={[690, 640]} konum={[380, 880]} metin="FOR YOU" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "someone")} bitis={K(1, "In the practical") - 0.2} capa={[1350, 520]} konum={[1545, 320]} metin="OR SOMEONE YOU COOK FOR" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "what the research")} bitis={K(1, "In the practical") - 0.2} vurgu="THE RESEARCH" not="what it found" x={1360} y={110} genislik={560} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1040, top: 120, width: 700, transform: `scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "22px 34px 28px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: RENK.altin }}>IN THE PRACTICAL PART</div>
        <div style={{ fontFamily: ANTON, fontSize: 84, lineHeight: 1.15, color: RENK.lacivert, opacity: t >= tL ? 1 : 0.15 }}>LABEL CHECK</div>
        <div style={{ display: "inline-block", marginTop: 6, opacity: al2, transform: `scale(${sc2})`, background: RENK.mercan, color: "#fff",
          borderRadius: 999, padding: "8px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>IF YOU WATCH YOUR SALT</div>
      </div>
    </>
  );
};

export default S08;
