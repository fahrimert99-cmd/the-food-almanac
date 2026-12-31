// Sahne 38 — haftada 5+ porsiyon ile 1'den az karşılaştırması. Görselde yalnızca 3 kâse var;
// sayı doğru olsun diye tek bir kâse kırpılıp 5 + 1 olarak dizilir.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, Img, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop, staticFile } from "../kutuphane";

// sağdaki kâsenin görseldeki sınırları ve dış hattı
const X = 640, Y = 455, W = 280, H = 200;
const HAT = "polygon(0% 22%, 6% 14%, 18% 9%, 30% 3%, 45% 0%, 62% 2%, 72% 8%, 88% 12%, 98% 19%, 100% 28%, 96% 45%, 86% 64%, 70% 79%, 66% 86%, 66% 90%, 56% 94%, 42% 94%, 33% 90%, 33% 85%, 25% 77%, 12% 62%, 3% 42%)";

const Kase: React.FC<{ t: number; bas: number; x: number; y: number; olcek: number }> = ({ t, bas, x, y, olcek }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x - (W * olcek) / 2, top: y, width: W * olcek, height: H * olcek, opacity: al, transform: `scale(${sc})` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `scale(${olcek})`, transformOrigin: "0 0", clipPath: HAT, overflow: "hidden" }}>
        <Img src={staticFile("img/tam/38.jpg")} style={{ position: "absolute", left: -X, top: -Y, width: 1920, height: 1080 }} />
      </div>
    </div>
  );
};

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tBes = K(0, "five or more"), tYok = K(0, "no more likely"), tAz = K(0, "less than one");
  const zoom = 1 + 0.03 * ilerle(t, 0, s.sure + 0.7);
  const aY = eout(ilerle(t, tYok, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 50%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        {/* raflar */}
        <div style={{ position: "absolute", left: 100, top: 637, width: 1180, height: 14, borderRadius: 7, background: "#C9A578", opacity: eout(ilerle(t, 0.1, 0.5)) }} />
        <div style={{ position: "absolute", left: 1470, top: 637, width: 330, height: 14, borderRadius: 7, background: "#C9A578", opacity: eout(ilerle(t, 0.1, 0.5)) }} />
        {[0, 1, 2, 3, 4].map((i) => <Kase key={i} t={t} bas={i === 0 ? 0.1 : tBes + (i - 1) * 0.16} x={212 + i * 232} y={480} olcek={0.82} />)}
        <Kase t={t} bas={tAz - 0.4} x={1635} y={480} olcek={0.82} />
      </AbsoluteFill>
      <Baslik t={t} bas={tBes} metin={b?.satirlar[0] ?? "5 A WEEK"} x={690} y={320} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tAz} metin="UNDER 1" x={1635} y={320} boyut={96} hiza="orta" renk={RENK.lacivert} />
      {(() => {
        const [sc, al] = pop(t, K(0, "than those"), 0.45);
        return (
          <div style={{ position: "absolute", left: 1375, top: 510, opacity: al, transform: `translate(-50%, 0) scale(${sc})`,
            fontFamily: ANTON, fontSize: 80, color: RENK.altin }}>VS</div>
        );
      })()}
      <div style={{ position: "absolute", left: 960, top: 760, transform: `translate(-50%, ${(1 - aY) * 18}px)`, opacity: aY, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${RENK.yesil}`, borderRadius: 999, padding: "20px 48px", fontFamily: INTER,
        fontWeight: 800, fontSize: 44, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        {(b?.not ?? "").toUpperCase()}
      </div>
    </AbsoluteFill>
  );
};

export default S38;
