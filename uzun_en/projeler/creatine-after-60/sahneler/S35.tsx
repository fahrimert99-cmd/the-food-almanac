// Sahne 35 — EFSA 2024: neden-sonuç bağı kurulmadı.
import React from "react";
import { ANTON, INTER, Etiket, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEfsa = K(0, "european"), tLink = K(0, "cause and effect"), tNot = K(0, "not been established");
  const a = eout(ilerle(t, tEfsa, 0.6));
  const b = eout(ilerle(t, tLink, 0.5));
  const [sc, al] = pop(t, tNot, 0.5);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "creatine")} metin="CREATINE" capa={[1262, 560]} konum={[1640, 700]} renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 56, top: 150, opacity: a, transform: `translateY(${(1 - a) * -16}px)`,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "18px 34px",
        boxShadow: "0 12px 30px rgba(48,40,34,0.25)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 54, lineHeight: 1.12, color: RENK.lacivert }}>EUROPEAN FOOD<br />SAFETY AUTHORITY</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.altin, letterSpacing: 3 }}>2024 REVIEW</div>
      </div>
      <div style={{ position: "absolute", left: 960, top: 850, transform: `translate(-50%, ${(1 - b) * 20}px)`, opacity: b, display: "flex",
        alignItems: "center", gap: 26, whiteSpace: "nowrap", background: "#FCF8EC", borderRadius: 999, padding: "14px 40px",
        border: `3px solid ${RENK.lacivert}`, fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>
        CREATINE <span style={{ color: RENK.altin, fontFamily: ANTON, fontSize: 48 }}>→ ?</span> BETTER MENTAL PERFORMANCE
      </div>
      <div style={{ position: "absolute", left: 710, top: 520, transform: `translate(-50%, -50%) rotate(-9deg) scale(${al ? 2 - sc : 1})`,
        opacity: al, border: `9px solid ${RENK.mercan}`, borderRadius: 20, padding: "10px 36px", background: "rgba(252,248,236,0.96)",
        fontFamily: ANTON, fontSize: 84, lineHeight: 1.15, color: RENK.mercan, textAlign: "center", whiteSpace: "nowrap" }}>
        NOT<br />ESTABLISHED
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S35;
