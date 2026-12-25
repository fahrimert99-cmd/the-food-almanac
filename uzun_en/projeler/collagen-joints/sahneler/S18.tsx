// Sahne 18 — 35 randomize çalışma birleştirildi (meta-analiz).
import React from "react";
import { ANTON, Baslik, INTER, KaynakEtiketi, Kamera, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sayac, sol } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const havuz = K(1, "pooled");
  const meta = K(2, "meta-analysis");
  const ortu = eout(ilerle(t, havuz - 0.2, 0.6));
  const kartlar = [
    { bas: K(1, "35"), n: sayac(t, K(1, "35"), 35, 0.9), ad: "randomized trials", x: 520 },
    { bas: K(1, "3,165"), n: Number(sayac(t, K(1, "3,165"), 3165, 1.1)).toLocaleString("en-US"), ad: "people with osteoarthritis", x: 1400 },
  ];
  const tek = sol(t, havuz - 0.2) * eout(ilerle(t, K(0, "single trial"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1740])} />
      <Ortu a={0.82 * ortu} />
      {tek > 0 && (
        <div style={{ position: "absolute", left: 960, top: 470, transform: "translateX(-50%)", opacity: tek, whiteSpace: "nowrap",
          background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "16px 40px",
          fontFamily: INTER, fontWeight: 800, fontSize: 46, color: RENK.lacivert }}>One trial can mislead</div>
      )}
      <Baslik t={t} bas={havuz} metin="RESULTS POOLED" x={960} y={230} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 310, textAlign: "center", opacity: eout(ilerle(t, K(1, "Taiwan"), 0.4)),
        fontFamily: INTER, fontWeight: 700, fontSize: 34, color: RENK.lacivert }}>by researchers in Taiwan</div>
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        return (
          <div key={k.x} style={{ position: "absolute", left: k.x, top: 430, width: 700, transform: `translateX(-50%) scale(${sc})`, opacity: al,
            textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 30, padding: "14px 0 24px",
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 170, lineHeight: 1.1, color: RENK.lacivert }}>{k.n}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>{k.ad}</div>
          </div>
        );
      })}
      <Baslik t={t} bas={meta} metin="META-ANALYSIS" x={960} y={820} boyut={120} renk={RENK.mercan} hiza="orta" />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "researchers")} />
    </>
  );
};

export default S18;
