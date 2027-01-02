// Sahne 34 — ızgarada süre: her on dakika sayıları yükseltir; marinat yardım eder ama silmez.
import React from "react";
import { AbsoluteFill, Baslik, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEk = K(1, "Every extra ten"), tYuk = K(1, "sharply upward"), tMar = K(1, "marinated or not");
  const tSonuc = K(2, "helps a lot"), tIptal = K(2, "does not cancel");
  const ort = 1 - eout(ilerle(t, K(2, "So a") - 0.2, 0.5));
  const dak = [tEk, tEk + 0.6, tYuk];
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])} />
      <div style={{ position: "absolute", left: 660, top: 790, width: 600, height: 124, borderRadius: 26, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, opacity: eout(ilerle(t, K(0, "something else"), 0.3)) * (1 - eout(ilerle(t, tEk - 0.3, 0.3))) }} />
      <Baslik t={t} bas={K(0, "something else")} bitis={tEk - 0.1} metin="SOMETHING ELSE" x={960} y={852} boyut={90} hiza="orta" renk={RENK.lacivert} />
      {/* temsili basamaklar: sayı yok */}
      <AbsoluteFill style={{ opacity: ort }}>
        <div style={{ position: "absolute", left: 560, top: 640, width: 800, height: 300, borderRadius: 28, background: "#FCF8EC",
          border: `4px solid ${RENK.lacivert}`, opacity: eout(ilerle(t, tEk, 0.4)) }} />
        {dak.map((b, i) => {
          const h = [60, 110, 180][i] * eout(ilerle(t, b, 0.7));
          return (
            <div key={i} style={{ position: "absolute", left: 660 + i * 220, top: 870 - h, width: 160, height: h, background: RENK.mercan, borderRadius: 10 }} />
          );
        })}
        <div style={{ position: "absolute", left: 590, top: 656, opacity: eout(ilerle(t, tEk, 0.5)), fontFamily: INTER, fontWeight: 800,
          fontSize: 28, color: RENK.lacivert }}>+10 MINUTES ON THE GRILL</div>
        <div style={{ position: "absolute", left: 660, top: 884, opacity: eout(ilerle(t, tMar, 0.5)), fontFamily: INTER, fontWeight: 800,
          fontSize: 28, color: RENK.koyuYesil }}>MARINATED OR NOT</div>
        <div style={{ position: "absolute", left: 1200, top: 892, opacity: eout(ilerle(t, tEk, 0.5)), fontFamily: INTER, fontWeight: 600,
          fontSize: 20, color: RENK.gri }}>ILLUSTRATIVE</div>
      </AbsoluteFill>
      {[{ b: tSonuc, m: "MARINADE HELPS A LOT", r: RENK.yesil, i: "onay" as const, y: 780 },
        { b: tIptal, m: "LONG COOKING STILL COUNTS", r: RENK.mercan, i: "uyari" as const, y: 885 }].map((o) => {
        const [sc, al] = pop(t, o.b, 0.5);
        return (
          <React.Fragment key={o.m}>
            <div style={{ position: "absolute", left: 960, top: o.y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al,
              background: RENK.kagitAcik, border: `4px solid ${o.r}`, borderRadius: 999, padding: "14px 44px 14px 100px", whiteSpace: "nowrap",
              fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.murekkep, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
              {o.m}
              <span style={{ position: "absolute", left: 8, top: "50%", width: 0, height: 0 }}><Ikon t={t} bas={o.b} ad={o.i} x={38} y={0} boyut={68} zemin={o.r} /></span>
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S34;
