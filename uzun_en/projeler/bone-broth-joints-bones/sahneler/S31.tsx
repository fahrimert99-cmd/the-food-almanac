// Sahne 31 — asit ve uzun kaynatma daha çok kalsiyum çeker; yine de miktar küçük.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Kamera, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKucuk = c[1].bas, tAlti = c[2].bas;
  const pOrtu = eout(ilerle(t, tKucuk - 0.2, 0.6));
  const pBar = eout(ilerle(t, tAlti, 0.6));
  const pDolu = eout(ilerle(t, K(2, "under"), 1.0));
  const [sc, al] = pop(t, K(2, "5 percent"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [10, 10, 1890], [70, 40, 1780])}>
        {/* şişedeki sahte yazıyı boş etiketle kapat */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M 360 163 L 399 96 Q 440 102 479 119 L 428 183 Q 395 168 360 163 Z" fill="#F4F0E2" stroke="#3A332C" strokeWidth={3} strokeLinejoin="round" />
        </svg>
        <Parcaciklar t={t} bas={K(0, "far more calcium")} kaynak={[640, 640]} hedef={[780, 500]} adet={20} omur={1.4} kavis={-120} tohum="asit" />
        <Etiket t={t} bas={K(0, "vinegar")} bitis={tKucuk - 0.2} capa={[440, 270]} konum={[180, 420]} metin="VINEGAR" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "far more calcium")} bitis={tKucuk - 0.2} capa={[760, 590]} konum={[960, 180]} metin="MORE CALCIUM" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "eight hours")} bitis={tKucuk - 0.2} capa={[1390, 340]} konum={[1580, 180]} metin="BEYOND 8 HOURS" renk={RENK.altin} />
      </Kamera>
      {/* kaynak hapı üst ortada: sol üstte şişe var */}
      {s.meta.etiket && (
        <div style={{ position: "absolute", left: 790, top: 44, opacity: eout(ilerle(t, 0.1, 0.5)) * sol(t, tKucuk - 0.2), display: "flex",
          alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff",
          fontFamily: INTER, fontWeight: 800, fontSize: 26, whiteSpace: "nowrap" }}>
          <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />
          {s.meta.etiket}
        </div>
      )}
      <AbsoluteFill style={{ backgroundColor: RENK.kagit, opacity: 0.95 * pOrtu }} />
      <Baslik t={t} bas={K(1, "many times")} metin="MANY TIMES A TINY AMOUNT" x={960} y={250} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "still be small")} metin="CAN STILL BE SMALL" x={960} y={350} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      {/* günlük ihtiyaca göre pay: %5'in altı */}
      <div style={{ opacity: pBar }}>
        <div style={{ position: "absolute", left: 260, top: 500, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>
          HOME-MADE &amp; SHOP BROTHS
        </div>
        <div style={{ position: "absolute", right: 260, top: 500, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.gri }}>
          DAILY CALCIUM NEEDS
        </div>
        <div style={{ position: "absolute", left: 260, top: 560, width: 1400, height: 96, borderRadius: 20, border: `4px solid ${RENK.murekkep}`,
          background: "#FCF8EC", boxSizing: "border-box", overflow: "hidden" }}>
          <div style={{ width: 1392 * 0.045 * pDolu, height: "100%", background: RENK.altin }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 960, top: 710, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, textAlign: "center", whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: ANTON, fontSize: 130, lineHeight: 1.1, color: RENK.altin }}>UNDER 5%</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>of daily needs</div>
      </div>
    </>
  );
};

export default S31;
