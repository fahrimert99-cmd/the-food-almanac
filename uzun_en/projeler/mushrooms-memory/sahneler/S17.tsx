import React from "react";
import { AbsoluteFill, Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Hesaba katılan etkenler: üstte sırayla onaylanan haplar
const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [["AGE", "age"], ["EDUCATION", "education"], ["SMOKING", "smoking"], ["DRINKING", "drinking"],
    ["ILLNESSES", "illnesses"], ["PHYSICAL ACTIVITY", "physical"], ["SOCIAL ACTIVITY", "social"]];
  return (
    <AbsoluteFill style={{ backgroundColor: "#F6F4EC" }}>
      {/* görsel küçültülüp aşağı alınır: üstte hap sırasına yer açılır */}
      <div style={{ position: "absolute", inset: 0, transform: "translateY(110px) scale(0.86)", transformOrigin: "50% 0",
        maskImage: "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)" }}>
        <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 11, 1880])} />
      </div>
      <Baslik t={t} bas={K(0, "link held")} metin="THE LINK HELD" x={1060} y={76} boyut={60} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 142, display: "flex", justifyContent: "center", gap: 14 }}>
        {ogeler.map(([ad, ifade]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.45);
          return (
            <div key={ad} style={{ opacity: al, transform: `scale(${sc})`, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "9px 20px", fontFamily: INTER, fontWeight: 800,
              fontSize: 25, color: RENK.lacivert, boxShadow: "0 8px 20px rgba(48,40,34,0.14)" }}>
              <span style={{ color: RENK.yesil }}>✓ </span>{ad}
            </div>
          );
        })}
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </AbsoluteFill>
  );
};
export default S17;
