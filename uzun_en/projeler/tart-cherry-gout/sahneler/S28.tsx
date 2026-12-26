// Sahne 28 — 2026 meta-analizi: 4 deneme, 392 kişi, küçük ortalama düşüş, değişken sonuçlar, sınırlı kanıt.
import React from "react";
import { BaslikBlok, INTER, ANTON, IkonYol, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani,
  pop, sayac } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t4 = K(0, "four trials"), t392 = K(0, "392");
  const a392 = eout(ilerle(t, t392, 0.4));
  const aV = eout(ilerle(t, K(0, "varied"), 0.5));
  const hap = (bas: number, y: number, renk: string, icerik: React.ReactNode) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1565, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 12, background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 28px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.murekkep, whiteSpace: "nowrap",
        boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{icerik}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        {/* görseldeki sert dikey kenarı kâğıda yumuşat */}
        <div style={{ position: "absolute", left: 1140, top: 0, width: 780, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 70px, ${kagit(1)} 100%)` }} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "small average")} satirlar={s.meta.baslik?.satirlar ?? []} x={1565} y={180} boyut={96} hiza="orta" />
      {/* dört deneme = dört sayfa */}
      {[0, 1, 2, 3].map((i) => {
        const [sc, al] = pop(t, t4 + i * 0.12, 0.45);
        return (
          <div key={i} style={{ position: "absolute", left: 1340 + i * 120, top: 370, width: 90, height: 118, opacity: al,
            transform: `scale(${sc})`, background: "#fff", border: `3px solid ${RENK.lacivert}`, borderRadius: 10, boxSizing: "border-box",
            boxShadow: "0 6px 16px rgba(48,40,34,0.16)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14,
            padding: "0 14px" }}>
            {[0, 1, 2, 3].map((j) => <div key={j} style={{ height: 6, borderRadius: 3, background: RENK.altin, opacity: 0.6 }} />)}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1215, width: 700, top: 505, textAlign: "center", opacity: a392, fontFamily: ANTON,
        fontSize: 66, color: RENK.lacivert }}>4 TRIALS · {sayac(t, t392, 392, 0.9)} PEOPLE</div>
      {hap(K(0, "small average"), 625, RENK.koyuYesil,
        <><span style={{ display: "flex", transform: "rotate(90deg)" }}><IkonYol ad="ok" boyut={34} renk={RENK.koyuYesil} /></span>SMALL AVERAGE DROP</>)}
      {/* temsili: sonuçların dağınıklığı (sayı yok) */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aV }}>
        <line x1={1320} y1={755} x2={1810} y2={755} stroke={RENK.murekkep} strokeOpacity={0.35} strokeWidth={4} />
        {[1360, 1520, 1600, 1770].map((x, i) => (
          <circle key={i} cx={1565 + (x - 1565) * eout(ilerle(t, K(0, "varied") + i * 0.1, 0.8))} cy={755} r={17} fill={RENK.altin}
            stroke="#fff" strokeWidth={4} />
        ))}
        <text x={1565} y={808} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>RESULTS VARIED A LOT</text>
        <text x={1565} y={842} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 2, fill: RENK.altin }}>ILLUSTRATIVE</text>
      </svg>
      {hap(K(1, "limited"), 870, RENK.mercan, "EVIDENCE: LIMITED")}
    </>
  );
};

export default S28;
