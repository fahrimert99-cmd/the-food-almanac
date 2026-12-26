// Sahne 25 — sonuç: ürik asit değişmedi; sağlıklı genç kadınlardaki hızlı düşüşten farklı (temsili çizim).
import React from "react";
import { BaslikBlok, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[3].bas - 0.35;
  const satir = (bas: number, metin: string, alt: string, y: number) => {
    const p = eout(ilerle(t, bas, 0.5)) * sol(t, cikis);
    return (
      <div style={{ position: "absolute", left: 1180, top: y, width: 680, opacity: p, transform: `translateX(${(1 - p) * 30}px)`,
        background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 22, padding: "16px 30px", boxSizing: "border-box",
        fontFamily: INTER, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <div style={{ fontWeight: 800, fontSize: 32, color: RENK.murekkep }}>{metin}</div>
        <div style={{ fontWeight: 600, fontSize: 26, color: RENK.koyuYesil }}>{alt}</div>
      </div>
    );
  };
  const aG = eout(ilerle(t, c[3].bas, 0.5));
  const pDuz = eout(ilerle(t, K(3, "very different"), 1.0));
  const pDip = eout(ilerle(t, K(3, "quick dip"), 1.0));
  const aKadin = eout(ilerle(t, K(3, "healthy young women"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])} />
      <BaslikBlok t={t} bas={K(1, "uric acid") - 0.1} satirlar={s.meta.baslik?.satirlar ?? []} x={1520} y={200} boyut={100} hiza="orta" />
      {satir(K(1, "uric acid"), "URIC ACID", "no meaningful change", 420)}
      {satir(K(1, "passed in urine"), "AMOUNT IN URINE", "no meaningful change", 545)}
      {satir(K(2, "Taking more"), "MORE CONCENTRATE", "did not help", 670)}
      <Ikon t={t} bas={K(2, "did not")} bitis={cikis} ad="carpi" x={1795} y={726} boyut={72} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1160, top: 390, width: 720, height: 500, opacity: aG, background: RENK.kagitAcik,
        borderRadius: 26, border: `3px solid ${RENK.lacivert}`, boxShadow: "0 10px 26px rgba(48,40,34,0.16)", boxSizing: "border-box" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aG }}>
        <text x={1200} y={445} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>uric acid</text>
        <polyline points="1210,470 1210,790 1840,790" fill="none" stroke={RENK.murekkep} strokeWidth={4} />
        <path d="M1220 540 L1820 540" pathLength={1} fill="none" stroke={RENK.lacivert} strokeWidth={10} strokeLinecap="round"
          strokeDasharray={1} strokeDashoffset={1 - pDuz} opacity={pDuz > 0 ? 1 : 0} />
        <path d="M1220 560 C1340 560 1380 720 1500 720 C1590 720 1640 660 1820 630" pathLength={1} fill="none" stroke={RENK.mercan}
          strokeWidth={10} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - pDip} opacity={pDip > 0 ? 1 : 0} />
        <text x={1820} y={515} textAnchor="end" opacity={pDuz} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>THIS STUDY</text>
        <text x={1520} y={765} textAnchor="middle" opacity={aKadin} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.mercan }}>HEALTHY YOUNG WOMEN</text>
        <rect x={1410} y={820} width={220} height={46} rx={23} fill="#FCF6E6" stroke={RENK.altin} strokeWidth={3} />
        <text x={1520} y={851} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 2, fill: RENK.altin }}>ILLUSTRATIVE</text>
      </svg>
    </>
  );
};

export default S25;
