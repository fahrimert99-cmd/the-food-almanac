// Sahne 38 — kreatinin biraz yükselebilir, süzme aynı; kâğıtta sorun gibi görünebilir.
import React from "react";
import { ANTON, INTER, Etiket, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUp = K(0, "creatinine up"), tFil = K(0, "filtering"), tPaper = K(1, "on paper"), tYok = K(1, "isn't there");
  const u = eout(ilerle(t, tUp - 0.2, 0.9)), f = eout(ilerle(t, tFil, 0.6));
  const [sc, al] = pop(t, K(1, "problem"), 0.5);
  const q = eout(ilerle(t, tYok, 0.5));
  const satir: React.CSSProperties = { fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, textAlign: "center" };
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "creatine")} metin="CREATINE" capa={[1520, 330]} konum={[1700, 640]} renk={RENK.yesil} />
        {/* klips tahtasının kâğıdı üzerinde temsili rapor */}
        <div style={{ position: "absolute", left: 830, top: 535, width: 430, transform: "translate(-50%, -50%) rotate(-17deg)" }}>
          <div style={{ ...satir, opacity: u }}>CREATININE</div>
          <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1.1, color: RENK.altin, textAlign: "center", opacity: u,
            transform: `translateY(${(1 - u) * 40}px)` }}>↑ UP</div>
          <div style={{ height: 4, background: RENK.lacivert, opacity: f * 0.3, margin: "10px 40px" }} />
          <div style={{ ...satir, opacity: f }}>KIDNEY FILTERING</div>
          <div style={{ fontFamily: ANTON, fontSize: 52, color: RENK.koyuYesil, textAlign: "center", opacity: f }}>AS BEFORE</div>
          <div style={{ ...satir, fontSize: 20, color: RENK.gri, opacity: u, marginTop: 6 }}>ILLUSTRATIVE</div>
        </div>
      </Kamera>
      <div style={{ position: "absolute", left: 40, top: 100, transform: `scale(${sc})`, transformOrigin: "0 0", opacity: al, display: "flex",
        flexDirection: "column", whiteSpace: "nowrap", background: "#FCF8EC", border: `5px solid ${RENK.mercan}`, borderRadius: 22,
        padding: "8px 24px", fontFamily: ANTON, fontSize: 40, color: RENK.mercan }}>
        LOOKS LIKE A PROBLEM
        <span style={{ opacity: q, color: RENK.koyuYesil }}>THAT ISN’T THERE</span>
      </div>
      {t >= tPaper && (
        <div style={{ position: "absolute", left: 50, top: 300, opacity: eout(ilerle(t, tPaper, 0.4)), ...satir, fontSize: 36,
          background: "#FCF8EC", borderRadius: 999, border: `3px solid ${RENK.lacivert}`, padding: "8px 28px" }}>ON PAPER</div>
      )}
    </>
  );
};

export default S38;
