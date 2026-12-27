// Sahne 29 — beş benzer deneme: ölümlerde net etki yok. Bozuk saat rakamları boş kadranla örtülür.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// boş kadran + yeni çizgiler ve akrep/yelkovan (görsel koordinatı)
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={1404} cy={492} rx={234} ry={231} fill="#F5EFDC" />
    <ellipse cx={1404} cy={492} rx={234} ry={231} fill="none" stroke={RENK.murekkep} strokeWidth={2} opacity={0.5} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return <line key={i} x1={1404 + Math.sin(a) * 176} y1={492 - Math.cos(a) * 174} x2={1404 + Math.sin(a) * 212} y2={492 - Math.cos(a) * 210}
        stroke={RENK.murekkep} strokeWidth={i % 3 ? 5 : 10} strokeLinecap="round" />;
    })}
    <line x1={1404} y1={492} x2={1476} y2={344} stroke={RENK.murekkep} strokeWidth={11} strokeLinecap="round" />
    <line x1={1404} y1={492} x2={1310} y2={440} stroke={RENK.murekkep} strokeWidth={13} strokeLinecap="round" />
    <circle cx={1404} cy={492} r={20} fill={RENK.murekkep} />
  </svg>
);

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tBes = K(0, "five similar"), tYok = K(0, "no clear effect"), tAdil = c[1].bas;
  const tKol = K(2, "Lower cholesterol"), tDegil = K(2, "not been shown"), tOmur = K(2, "longer life");
  const fazA = sol(t, tAdil - 0.2);
  const [sy, ay] = pop(t, tYok, 0.5);
  const [sk, ak] = pop(t, tKol, 0.5);
  const [sn, an] = pop(t, tDegil, 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Kadran />
        <Etiket t={t} bas={tOmur} capa={[1404, 330]} konum={[1020, 390]} metin="LONGER LIFE?" renk={RENK.mercan} />
      </Kamera>
      {/* 1. cümle: beş deneme */}
      {t >= tBes && fazA > 0 && (
        <div style={{ position: "absolute", left: 90, top: 80, opacity: fazA }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: RENK.lacivert }}>FIVE TRIALS POOLED</div>
          <div style={{ display: "flex", gap: 22, marginTop: 18 }}>
            {[0, 1, 2, 3, 4].map((i) => {
              const [sc, al] = pop(t, tBes + i * 0.14, 0.45);
              return <div key={i} style={{ width: 84, height: 84, borderRadius: "50%", background: RENK.lacivert, color: "#fff", opacity: al,
                transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40 }}>{i + 1}</div>;
            })}
          </div>
          <div style={{ marginTop: 18, display: "inline-block", opacity: ay, transform: `scale(${sy})`, transformOrigin: "0 50%",
            background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 22, padding: "8px 28px", fontFamily: ANTON,
            fontSize: 50, color: RENK.lacivert, whiteSpace: "nowrap" }}>NO CLEAR EFFECT ON DEATHS</div>
        </div>
      )}
      <Baslik t={t} bas={tAdil} bitis={tKol - 0.2} metin="THE FAIR READING" x={90} y={220} boyut={100} renk={RENK.koyuYesil} />
      {/* 3. cümle: kolesterol düşüşü uzun ömrü garanti etmiyor */}
      <div style={{ position: "absolute", left: 90, top: 90, opacity: ak, transform: `scale(${sk})`, transformOrigin: "0 50%",
        fontFamily: ANTON, fontSize: 76, color: RENK.lacivert, whiteSpace: "nowrap" }}>LOWER CHOLESTEROL</div>
      <div style={{ position: "absolute", left: 90, top: 200, opacity: an, transform: `scale(${sn})`, transformOrigin: "0 50%",
        display: "flex", alignItems: "center", gap: 18, fontFamily: ANTON, whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 96, color: RENK.mercan, lineHeight: 1, fontFamily: INTER, fontWeight: 800 }}>≠</span>
        <span style={{ fontSize: 58, color: RENK.koyuYesil }}>GUARANTEED LONGER LIFE</span>
      </div>
      <div style={{ position: "absolute", left: 90, top: 325, opacity: an, fontFamily: INTER, fontWeight: 700, fontSize: 30, color: RENK.gri }}>
        not shown in these trials</div>
    </>
  );
};

export default S29;
