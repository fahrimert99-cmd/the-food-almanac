// Sahne 44 — NCCIH: güçlü kanıt yok.
import React from "react";
import { ANTON, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s0, a0] = pop(t, K(0, "National Institutes"), 0.5);
  const [sk, ak] = pop(t, K(0, "no strong evidence"), 0.6);
  const satir = (ifade: string) => eout(ilerle(t, K(0, ifade), 0.45));
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [100, 60, 1720])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {/* üstte kurum hapı, sonra ortada bulgu kartı; merdivendeki sepet açık kalır */}
      <div style={{ position: "absolute", left: 960, top: 140, transform: `translate(-50%,0) scale(${s0})`, opacity: a0,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "12px 32px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert,
        boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>NIH CENTER FOR COMPLEMENTARY HEALTH</div>
      <div style={{ position: "absolute", left: 960, top: 250, width: 980, transform: `translate(-50%,0) scale(${sk})`, opacity: ak,
        background: "rgba(252,248,236,0.97)", border: `4px solid ${RENK.altin}`, borderRadius: 28, padding: "22px 30px 30px",
        textAlign: "center", boxShadow: "0 16px 36px rgba(48,40,34,0.28)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1.1, color: RENK.mercan }}>NO STRONG EVIDENCE</div>
        <div style={{ opacity: satir("any complementary"), fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert, marginTop: 8 }}>
          that any complementary approach</div>
        <div style={{ opacity: satir("prevent"), fontFamily: ANTON, fontSize: 52, lineHeight: 1.2, color: RENK.koyuYesil, marginTop: 10 }}>
          CAN PREVENT COGNITIVE IMPAIRMENT</div>
      </div>
    </>
  );
};

export default S44;
