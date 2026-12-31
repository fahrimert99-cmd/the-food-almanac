// Sahne 17 — Brezilya denemesi: ilaç almayan chia grubunda 147 → 137; plasebo değişmedi; gruplar küçük.
import React from "react";
import { ANTON, Baslik, Etiket, Ikon, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tChia = K(0, "chia users"), tIlac = K(0, "not taking"), tUst = K(0, "147"), tAlt = K(0, "137");
  const tPla = K(1, "placebo group"), tDeg = K(1, "did not change");
  const tKucuk = K(2, "ten people or fewer");
  const [sU, aU] = pop(t, tUst, 0.5);
  const [sA, aA] = pop(t, tAlt, 0.5);
  const pOk = eout(ilerle(t, K(0, "fell"), 0.7));
  const [sP, aP] = pop(t, tPla, 0.5);
  const aDeg = eout(ilerle(t, tDeg, 0.4));
  const aIlac = eout(ilerle(t, tIlac, 0.5));
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 36, 1800])}>
        <Etiket t={t} bas={tChia} bitis={tPla - 0.2} capa={[520, 750]} konum={[330, 935]} metin="CHIA FLOUR" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tChia} metin="CHIA, UNTREATED GROUP" x={1480} y={170} boyut={56} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1480, top: 220, transform: "translateX(-50%)", opacity: aIlac, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>NO BLOOD PRESSURE MEDICINE</div>
      <div style={{ position: "absolute", left: 1230, top: 290, width: 220, textAlign: "center", transform: `scale(${sU})`, opacity: aU,
        fontFamily: ANTON, fontSize: 140, lineHeight: "170px", color: RENK.lacivert }}>147</div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pOk > 0 ? 1 : 0}>
          <line x1={1465} y1={378} x2={1465 + 45 * pOk} y2={378} stroke={RENK.altin} strokeWidth={12} strokeLinecap="round" />
          {pOk > 0.9 && <polyline points="1492,358 1514,378 1492,398" fill="none" stroke={RENK.altin} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      </svg>
      <div style={{ position: "absolute", left: 1530, top: 290, width: 220, textAlign: "center", transform: `scale(${sA})`, opacity: aA,
        fontFamily: ANTON, fontSize: 140, lineHeight: "170px", color: RENK.yesil }}>137</div>
      <div style={{ position: "absolute", left: 1480, top: 470, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(0, "top number"), 0.4)),
        fontFamily: INTER, fontWeight: 700, fontSize: 28, color: RENK.gri, whiteSpace: "nowrap" }}>top number, about</div>
      <div style={{ position: "absolute", left: 1480, top: 545, width: 640, transform: `translateX(-50%) scale(${sP})`, opacity: aP,
        boxSizing: "border-box", padding: "18px 28px", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 24,
        textAlign: "center", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <div style={{ fontSize: 28, letterSpacing: 2 }}>PLACEBO · ALL ON MEDICINE</div>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 60, color: RENK.gri, opacity: aDeg }}>NO CHANGE</div>
      </div>
      <VurguRozet t={t} bas={tKucuk} vurgu="≤ 10" not="people in each group" x={1480} y={745} genislik={400} boyut={84} renk={RENK.mercan} />
      <Ikon t={t} bas={tKucuk + 0.25} ad="uyari" x={1210} y={825} zemin={RENK.mercan} />
    </>
  );
};

export default S17;
