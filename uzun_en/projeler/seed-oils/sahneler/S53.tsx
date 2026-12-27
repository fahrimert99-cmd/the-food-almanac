// Sahne 53 — kızartma/atıştırmalık ayrı konu; tereyağı ve domuz yağı yerine sıvı yağ, bütün tabağa bak.
import React from "react";
import { AbsoluteFill, ANTON, Etiket, GorselKart, INTER, Kamera, Panel, RENK, SP, einout, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  const aAyri = eout(ilerle(t, K(0, "separate question"), 0.5)) * sol(t, gec);
  const [s1, a1] = pop(t, K(1, "butter"), 0.5);
  const [s2, a2] = pop(t, K(1, "oil,") , 0.5);
  const tTabak = K(1, "keep an eye");
  const pC = einout(ilerle(t, tTabak, 1.1));
  const [sT, aT] = pop(t, K(1, "whole plate"), 0.55);
  const hap: React.CSSProperties = { borderRadius: 18, padding: "14px 0", width: 440, textAlign: "center", fontFamily: ANTON, fontSize: 54, color: "#fff" };
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      {/* tabak sola kaydırılır; sağ kenar panelle örtülür */}
      <AbsoluteFill style={{ transform: "translateX(-260px)" }}>
        <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1830])}>
          <Etiket t={t} bas={K(0, "the bottle")} bitis={gec} metin="COOKING OIL" capa={[1140, 400]} konum={[1440, 165]} renk={RENK.koyuYesil} />
          {pC > 0 && (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
              <ellipse cx={960} cy={552} rx={645} ry={400} fill="none" stroke={RENK.altin} strokeWidth={8} pathLength={1}
                strokeDasharray={`${pC} 1`} strokeLinecap="round" />
            </svg>
          )}
        </Kamera>
      </AbsoluteFill>
      <Panel a={1} taraf="sag" genislik={640} />
      <GorselKart t={t} bas={K(0, "fries")} bitis={gec} gorsel="tam/34" kirp={[60, 210, 1060, 960]} x={1620} y={450} w={420} h={315}
        aci={3} etiket="FRIES & SNACKS" />
      {aAyri > 0 && (
        <div style={{ position: "absolute", left: 1620, top: 710, transform: "translateX(-50%)", opacity: aAyri, whiteSpace: "nowrap",
          fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: RENK.lacivert, background: RENK.kagitAcik,
          border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 24px" }}>A SEPARATE QUESTION</div>
      )}
      {/* 2. cümle: takas */}
      <div style={{ position: "absolute", left: 1400, top: 280, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ ...hap, background: RENK.mercan, opacity: a1, transform: `scale(${s1})` }}>BUTTER & LARD</div>
        <div style={{ fontFamily: ANTON, fontSize: 80, lineHeight: 1, color: RENK.altin, opacity: a2 }}>↓</div>
        <div style={{ ...hap, background: RENK.yesil, opacity: a2, transform: `scale(${s2})` }}>LIQUID OIL</div>
        <div style={{ marginTop: 50, opacity: aT, transform: `scale(${sT})`, width: 440, textAlign: "center", fontFamily: ANTON,
          fontSize: 60, color: RENK.lacivert, borderTop: `6px solid ${RENK.altin}`, paddingTop: 16 }}>THE WHOLE PLATE</div>
      </div>
    </AbsoluteFill>
  );
};

export default S53;
