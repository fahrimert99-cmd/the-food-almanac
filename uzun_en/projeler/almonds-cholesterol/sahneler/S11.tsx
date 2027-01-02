// Sahne 11 — 2025 derlemesi: 36 yayın; LDL, toplam kolesterol ve ApoB.
import React from "react";
import { ANTON, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t36 = K(0, "36"), tLdl = K(1, "LDL"), tBes = K(1, "5 milligrams"), tTop = K(1, "total cholesterol"), tApo = K(2, "apolipoprotein");
  const kart = (bas: number) => {
    const [sc, al] = pop(t, bas, 0.55);
    return { transform: `scale(${sc})`, opacity: al } as const;
  };
  const satirlar = [
    { bas: tLdl, ad: "LDL", deger: t >= tBes ? "≈ 5 mg/dL lower" : "lower" },
    { bas: tTop, ad: "TOTAL CHOLESTEROL", deger: "lower" },
    { bas: tApo, ad: "APOLIPOPROTEIN B", deger: "lower" },
  ];
  const a36 = eout(ilerle(t, t36, 0.4));
  return (
    <>
      {/* görsel sola alınır: sağda sonuç sütunu */}
      <div style={{ position: "absolute", inset: 0, background: RENK.kagit }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: "translate(-40px, 190px) scale(0.64)",
        WebkitMaskImage: "radial-gradient(ellipse 62% 62% at 50% 50%, #000 78%, transparent 96%)" }}>
        <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
          {/* gözlük sapındaki sahte yazıyı örter */}
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={1112} y1={783} x2={1250} y2={783} stroke="#6b4a38" strokeWidth={22} strokeLinecap="round" />
            <line x1={1572} y1={762} x2={1652} y2={765} stroke="#6b4a38" strokeWidth={22} strokeLinecap="round" />
          </svg>
        </Kamera>
      </div>
      <div style={{ position: "absolute", left: 1180, top: 150, width: 670, display: "flex", alignItems: "center", gap: 24, ...kart(t36) }}>
        <div style={{ fontFamily: ANTON, fontSize: 170, lineHeight: 1.1, color: RENK.koyuYesil }}>{a36 > 0 ? sayac(t, t36, 36, 0.8) : ""}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, lineHeight: 1.25, color: RENK.lacivert }}>
          publications of<br />randomized trials</div>
      </div>
      <div style={{ position: "absolute", left: 1180, top: 360, width: 670, fontFamily: INTER, fontWeight: 600, fontSize: 30,
        color: RENK.gri, opacity: eout(ilerle(t, K(0, "adults"), 0.5)) }}>adults without heart disease</div>
      {satirlar.map((r, i) => (
        <div key={r.ad} style={{ position: "absolute", left: 1180, top: 440 + i * 150, width: 660, boxSizing: "border-box", ...kart(r.bas),
          background: "#FCF8EC", border: `4px solid ${i === 0 ? RENK.altin : RENK.yesil}`, borderRadius: 26, padding: "16px 30px",
          display: "flex", alignItems: "center", gap: 24, boxShadow: "0 10px 26px rgba(48,40,34,0.14)" }}>
          <span style={{ fontFamily: ANTON, fontSize: 70, color: RENK.yesil, lineHeight: 1.1 }}>↓</span>
          <div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert }}>{r.ad}</div>
            <div style={{ fontFamily: ANTON, fontSize: 44, color: i === 0 ? RENK.altin : RENK.koyuYesil, lineHeight: 1.3 }}>{r.deger}</div>
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 1180, top: 895, width: 660, textAlign: "center", fontFamily: INTER, fontWeight: 600,
        fontSize: 24, color: RENK.gri, opacity: eout(ilerle(t, K(2, "found on LDL"), 0.5)) }}>ApoB: a protein on LDL and similar particles</div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S11;
