// Sahne 10 — kılavuza göre normal değer; manşetteki sahte yazı kumaş yamasıyla örtülür.
import React from "react";
import { Baslik, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = (m: string, v: string, bas: number, y: number, renk: string) => {
    const a = eout(ilerle(t, bas, 0.45));
    return (
      <div style={{ position: "absolute", left: 1250, top: y, width: 580, opacity: a, transform: `translateY(${(1 - a) * 14}px)`,
        display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `3px solid ${renk}`, padding: "6px 10px",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>
        <span>{m}</span><span style={{ color: renk, fontSize: 44 }}>{v}</span>
      </div>
    );
  };
  const org = (m: string, bas: number, y: number) => {
    const a = eout(ilerle(t, bas, 0.45));
    return (
      <div style={{ position: "absolute", left: 1540, top: y, transform: `translate(-50%, ${(1 - a) * 12}px)`, opacity: a,
        whiteSpace: "nowrap", background: "#FCF8EC", border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "8px 24px",
        fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>{m}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        {/* görselin sağ kenarındaki sert çizgi yumuşatılır */}
        <div style={{ position: "absolute", left: 1040, top: 0, width: 150, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, #F3F3EE 88%, #F3F3EE)` }} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M132 505 L304 545 L304 815 L132 745 Z" fill="#B4B6A8" stroke="#3c3a34" strokeWidth={4} strokeLinejoin="round" />
          <path d="M146 525 L290 558 L290 794 L146 735 Z" fill="none" stroke="#55534a" strokeWidth={3} strokeDasharray="10 9" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={134} y1={560 + i * 24} x2={302} y2={600 + i * 24} stroke="#6d6c60" strokeOpacity={0.18} strokeWidth={2} />
          ))}
        </svg>
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "2025 guideline")} />
      {org("AMERICAN HEART ASSOCIATION", K(0, "American Heart"), 130)}
      {org("AMERICAN COLLEGE OF CARDIOLOGY", K(0, "American College"), 202)}
      <Baslik t={t} bas={K(0, "normal")} metin="NORMAL" x={1540} y={380} boyut={128} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "below")} vurgu="<120/80" x={1540} y={480} genislik={580} boyut={132} renk={RENK.yesil} />
      {satir("TOP NUMBER", "<120", K(0, "120"), 710, RENK.yesil)}
      {satir("BOTTOM NUMBER", "<80", K(0, "over"), 800, RENK.yesil)}
    </>
  );
};

export default S10;
