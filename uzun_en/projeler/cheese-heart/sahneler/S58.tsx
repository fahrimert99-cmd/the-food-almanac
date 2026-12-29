// Sahne 58 — özet: toplum çalışmaları; risk artışı görülmedi ama koruma kanıtı değil.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "Population"), 0.5);
  const [s2, a2] = pop(t, K(0, "not show"), 0.5);
  const [s3, a3] = pop(t, K(0, "cannot prove"), 0.5);
  const kutu: React.CSSProperties = { position: "absolute", background: "#FCF8EC", borderRadius: 26, textAlign: "center",
    boxShadow: "0 10px 26px rgba(48,40,34,0.2)" };
  return (
    <>
      {/* alttaki imza pencerenin dışında; duvardaki sahte yazılı tabela ve sağ alttaki imza yamayla kapalı */}
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [70, 40, 1740], [110, 70, 1650])}>
        <div style={{ position: "absolute", left: 1504, top: 272, width: 90, height: 126, borderRadius: 18,
          background: "#E9E1CF", boxShadow: "0 0 12px 8px #E9E1CF" }} />
        <div style={{ position: "absolute", left: 1628, top: 882, width: 96, height: 44, borderRadius: 16,
          background: "linear-gradient(135deg, #E4DCCB, #EEEADF)", boxShadow: "0 0 8px 6px #E8E2D4" }} />
        <Etiket t={t} bas={K(0, "moderate")} capa={[990, 570]} konum={[990, 290]} metin="MODERATE CHEESE EATERS" renk={RENK.altin} />
      </Kamera>
      <div style={{ ...kutu, left: 60, top: 60, width: 760, padding: "16px 0 22px", border: `4px solid ${RENK.yesil}`, opacity: a1, transform: `scale(${s1})` }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: RENK.altin }}>POPULATION STUDIES</div>
        <div style={{ fontFamily: ANTON, fontSize: 60, lineHeight: 1.3, color: RENK.koyuYesil, opacity: a2, transform: `scale(${s2})` }}>NO EXTRA RISK SEEN</div>
      </div>
      <div style={{ ...kutu, left: 560, top: 800, width: 800, padding: "8px 0 14px", border: `4px solid ${RENK.mercan}`, opacity: a3, transform: `scale(${s3})` }}>
        <div style={{ fontFamily: ANTON, fontSize: 66, lineHeight: 1.3, color: RENK.mercan }}>NOT PROOF OF PROTECTION</div>
      </div>
    </>
  );
};

export default S58;
