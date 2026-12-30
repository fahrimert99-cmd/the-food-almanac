// Sahne 33 — iki terim: açlık kan şekeri ve açlık insülini. Görsel solda, tanım kartları sağda.
import React from "react";
import { AbsoluteFill, Baslik, Img, INTER, RENK, SP, einout, eout, ilerle, kelimeZamani, pop, staticFile } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; h: number; renk: string; ad: string; children?: React.ReactNode }> = ({
  t, bas, y, h, renk, ad, children,
}) => {
  const p = eout(ilerle(t, bas, 0.5));
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1070, top: y, width: 790, height: h, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ position: "absolute", left: 34, top: 18, fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 2, color: renk }}>{ad}</div>
      {children}
    </div>
  );
};

const satir = (t: number, bas: number, y: number, metin: string) => (
  <div style={{ position: "absolute", left: 34, top: y, opacity: eout(ilerle(t, bas, 0.4)), fontFamily: INTER, fontWeight: 600,
    fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
);

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = 0.82 + 0.04 * einout(ilerle(t, 0, s.sure + 0.7));
  const tTasi = K(2, "moves");
  const [sc, al] = pop(t, K(2, "hormone"), 0.5);
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      {/* görsel küçültülüp sola alınır; kenarlar kâğıda yumuşakça karışır */}
      <div style={{ position: "absolute", width: 1920, height: 1080, left: 520 - 945 * z, top: 600 - 500 * z, transform: `scale(${z})`,
        transformOrigin: "0 0" }}>
        <Img src={staticFile("img/tam/33.jpg")} style={{ position: "absolute", width: 1920, height: 1080,
          WebkitMaskImage: "radial-gradient(ellipse 44% 48% at 49% 48%, #000 78%, transparent 100%)" }} />
        {/* kavanoz ağzındaki kahve kusuru cam rengiyle örtülür */}
        <div style={{ position: "absolute", left: 1158, top: 258, width: 262, height: 62, borderRadius: "50%",
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #EDEBE3 0%, #EDEBE3 72%, rgba(237,235,227,0) 100%)" }} />
      </div>
      <Baslik t={t} bas={K(0, "Two terms")} metin="TWO TERMS" x={520} y={190} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Kart t={t} bas={K(1, "Fasting")} y={90} h={210} renk={RENK.koyuYesil} ad="FASTING BLOOD SUGAR">
        {satir(t, K(1, "reading"), 84, "the reading after")}
        {satir(t, K(1, "night"), 134, "a night without food")}
      </Kart>
      <Kart t={t} bas={K(2, "Insulin")} y={330} h={350} renk={RENK.altin} ad="INSULIN">
        {satir(t, K(2, "hormone"), 78, "the hormone that moves sugar")}
        {satir(t, K(2, "into your"), 122, "into your cells")}
        <svg width={780} height={160} style={{ position: "absolute", left: 0, top: 176 }}>
          <circle cx={620} cy={80} r={68} fill="#F2DFD8" stroke={RENK.mercan} strokeWidth={5} />
          <text x={620} y={90} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800 }} fontSize={28} fill={RENK.lacivert}>CELL</text>
          {[0, 1, 2, 3, 4].map((i) => {
            const u = ((t - tTasi - i * 0.3) / 1.5) % 1;
            if (t < tTasi + i * 0.3) return null;
            return <circle key={i} cx={200 + 370 * u} cy={80 + Math.sin(i * 2.4) * 30 * (1 - u)} r={12} fill={RENK.altin} opacity={Math.sin(Math.PI * u)} />;
          })}
          <g opacity={al} transform={`translate(110 80) scale(${sc})`}>
            <text y={10} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800 }} fontSize={28} fill={RENK.lacivert}>SUGAR →</text>
          </g>
        </svg>
      </Kart>
      <Kart t={t} bas={K(2, "fasting insulin")} y={710} h={180} renk={RENK.koyuYesil} ad="FASTING INSULIN">
        {satir(t, K(2, "level"), 92, "its level at that same time")}
      </Kart>
    </AbsoluteFill>
  );
};

export default S33;
