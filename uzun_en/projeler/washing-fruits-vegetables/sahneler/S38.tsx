// Sahne 38 — 2026 derlemesi ve yazarların kimliği.
import React from "react";
import { AbsoluteFill, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(1, "Its authors"), 0.5));
  const a2 = eout(ilerle(t, K(1, "advocacy organization"), 0.5));
  const a3 = eout(ilerle(t, K(1, "worth knowing"), 0.5));
  const ewg = eout(ilerle(t, K(1, "Environmental"), 0.5));
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 0, 1760])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} y={28} />}
      <VurguRozet t={t} bas={K(0, "47 studies")} bitis={K(1, "Its authors") - 0.2} vurgu="47" not="studies pooled" x={1520} y={170} boyut={150} />
      <div style={{ position: "absolute", left: 1220, top: 130, width: 640, opacity: a, transform: `translateY(${(1 - a) * 16}px)`,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "22px 30px",
        fontFamily: INTER, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: 3, color: RENK.altin }}>AUTHORS WORK FOR</div>
        <div style={{ fontWeight: 800, fontSize: 36, lineHeight: 1.2, marginTop: 8, minHeight: 86, opacity: ewg }}>Environmental Working Group</div>
        <div style={{ fontWeight: 600, fontSize: 28, lineHeight: 1.3, marginTop: 10, opacity: a2 }}>Advocacy organization that campaigns on pesticides</div>
      </div>
      <div style={{ position: "absolute", left: 1540, top: 430, transform: `translate(-50%, ${(1 - a3) * 12}px)`, opacity: a3,
        whiteSpace: "nowrap", background: RENK.altin, color: "#fff", borderRadius: 999, padding: "10px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>WORTH KNOWING</div>
    </AbsoluteFill>
  );
};

export default S38;
