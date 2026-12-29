// Sahne 17 — iki derleme (2023 ve 2017) yaklaşık aynı sonucu buldu; sağ boşlukta iki kart.
import React from "react";
import { ANTON, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, y: number, yil: string, ad: string, satirlar: [number, string][]) => {
    const [sc, al] = pop(t, bas, 0.55);
    if (al <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 1140, top: y, width: 720, boxSizing: "border-box", padding: "22px 34px",
        opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${RENK.lacivert}`,
        borderRadius: 26, boxShadow: "0 12px 30px rgba(48,40,34,0.16)", display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontFamily: ANTON, fontSize: 88, color: RENK.koyuYesil, lineHeight: 1.1 }}>{yil}</div>
        <div style={{ borderLeft: `5px solid ${RENK.altin}`, paddingLeft: 26 }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.altin }}>{ad}</div>
          {satirlar.map(([b, m]) => (
            <div key={m} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert, lineHeight: 1.35,
              opacity: eout(ilerle(t, b, 0.4)) }}>{m}</div>
          ))}
        </div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1830])} />
      {kart(K(0, "2023 analysis"), 130, "2023", "ANALYSIS", [[K(0, "14 trials"), "14 TRIALS"], [K(0, "573 people"), "573 PEOPLE"]])}
      <VurguRozet t={t} bas={K(1, "about 5")} vurgu={s.meta.baslik?.vurgu ?? "≈ –5"} not={s.meta.baslik?.not}
        x={1500} y={370} genislik={440} boyut={120} />
      {kart(K(2, "2017 analysis"), 640, "2017", "ANALYSIS", [[K(2, "8 placebo-controlled"), "8 TRIALS"], [K(2, "placebo-controlled"), "PLACEBO-CONTROLLED"]])}
      {/* kaynak hapı: sol üstte lamba olduğu için sağ altta */}
      <div style={{ position: "absolute", right: 60, top: 860, opacity: eout(ilerle(t, K(2, "2017"), 0.5)), display: "flex",
        alignItems: "center", gap: 14, background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 28px 12px 20px",
        fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />
        {s.meta.etiket}
      </div>
    </>
  );
};

export default S17;
