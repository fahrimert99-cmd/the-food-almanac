// Sahne 22 — sınırlar: ölümler, geniş aralık (temsili), yüksek potasyum.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const kutu: React.CSSProperties = { position: "absolute", left: 250, top: 330, width: 860, height: 370, background: "#FCF8EC",
  border: `4px solid ${RENK.lacivert}`, borderRadius: 30, boxShadow: "0 14px 34px rgba(48,40,34,0.22)", textAlign: "center",
  fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAralik = K(0, "much smaller") - 0.1, tKan = K(1, "Blood") - 0.1;
  const a1 = eout(ilerle(t, K(0, "Deaths"), 0.5)) * sol(t, tAralik - 0.4);
  const a2 = eout(ilerle(t, tAralik, 0.5)) * sol(t, tKan - 0.45);
  const a3 = eout(ilerle(t, tKan, 0.5));
  const pFark = eout(ilerle(t, K(0, "not clearly"), 0.5));
  const pCiz = einout(ilerle(t, K(0, "the range"), 1.6));
  const pGenis = eout(ilerle(t, K(0, "wide"), 0.4));
  const pK = eout(ilerle(t, K(1, "high potassium"), 0.5));
  const pSik = eout(ilerle(t, K(1, "more often"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 30, 1780])}>
        <Etiket t={t} bas={K(1, "substitute")} capa={[1350, 390]} konum={[1640, 240]} metin="SUBSTITUTE" renk={RENK.yesil} />
      </Kamera>
      {a1 > 0 && (
        <div style={{ ...kutu, opacity: a1 }}>
          <div style={{ fontSize: 36, letterSpacing: 4, marginTop: 56 }}>DEATHS OVERALL</div>
          <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 90, lineHeight: 1.15, color: RENK.altin, marginTop: 20, opacity: pFark }}>
            NOT CLEARLY<br />DIFFERENT</div>
        </div>
      )}
      {a2 > 0 && (
        <div style={{ ...kutu, opacity: a2 }}>
          <div style={{ fontSize: 36, letterSpacing: 3, marginTop: 34 }}>SMALLER STUDY · HEART EVENTS</div>
          <svg width={852} height={150} style={{ marginTop: 20 }}>
            <line x1={426 - 340 * pCiz} x2={426 + 340 * pCiz} y1={70} y2={70} stroke={RENK.altin} strokeWidth={14} />
            {[-1, 1].map((y) => <line key={y} x1={426 + 340 * pCiz * y} x2={426 + 340 * pCiz * y} y1={38} y2={102} stroke={RENK.altin} strokeWidth={10} />)}
            <circle cx={426} cy={70} r={20 * pCiz} fill={RENK.lacivert} />
          </svg>
          <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 52, color: RENK.koyuYesil, opacity: pGenis }}>WIDE RANGE</div>
          <div style={{ position: "absolute", right: 24, bottom: 14, fontSize: 20, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </div>
      )}
      {a3 > 0 && (
        <div style={{ ...kutu, opacity: a3 }}>
          <div style={{ fontSize: 36, letterSpacing: 4, marginTop: 50 }}>BLOOD TESTS</div>
          <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 84, lineHeight: 1.2, color: RENK.mercan, marginTop: 24, opacity: pK }}>HIGH POTASSIUM</div>
          <div style={{ fontSize: 34, marginTop: 14, opacity: pSik }}>more often with the substitute</div>
        </div>
      )}
    </>
  );
};

export default S22;
