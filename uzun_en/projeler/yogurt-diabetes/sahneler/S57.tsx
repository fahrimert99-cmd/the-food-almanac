// Sahne 57 — özet: bağlantı var, kanıt sınırlı.
import React from "react";
import { ANTON, Baslik, Etiket, Ikon, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUzun = K(0, "long-term"), tAz = K(0, "somewhat less likely"), tTip = K(0, "type 2 diabetes");
  const tBag = K(1, "a link"), tKanit = K(1, "not proof"), tFda = K(1, "FDA");
  const tYok = K(2, "hasn't been shown"), tTedavi = K(2, "treat"), tA1c = K(2, "lower A1C");
  const [, aFda] = pop(t, tFda, 0.5);
  const X = 1480;
  const son1 = tBag - 0.3, son2 = tYok - 0.35;
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1790])}>
        <Etiket t={t} bas={K(0, "yogurt")} capa={[600, 420]} konum={[300, 190]} metin="YOGURT" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.5))} genislik={1000} opak={0.96} />

      <Baslik t={t} bas={tUzun} bitis={son1} metin="LONG-TERM STUDIES" x={X} y={250} boyut={34} renk={RENK.altin} hiza="orta" font="inter" aralik={4} />
      <Baslik t={t} bas={tAz} bitis={son1} metin="SOMEWHAT" x={X} y={370} boyut={108} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tAz + 0.3} bitis={son1} metin="LESS LIKELY" x={X} y={495} boyut={108} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tTip} bitis={son1} metin="TYPE 2 DIABETES" x={X} y={610} boyut={40} renk={RENK.lacivert} hiza="orta" font="inter" />

      <Baslik t={t} bas={tBag} bitis={son2} metin="A LINK," x={X} y={320} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tKanit} bitis={son2} metin="NOT PROOF" x={X} y={470} boyut={130} renk={RENK.mercan} hiza="orta" />
      {t >= tFda && t < son2 + 0.3 && (
        <div style={{ position: "absolute", left: X, top: 600, transform: "translateX(-50%)", opacity: aFda * (1 - ilerle(t, son2, 0.3)),
          background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 34px", whiteSpace: "nowrap",
          fontFamily: INTER, fontWeight: 800, fontSize: 34 }}>FDA: EVIDENCE IS LIMITED</div>
      )}

      <Baslik t={t} bas={tYok} metin="NOT SHOWN TO" x={X} y={280} boyut={96} renk={RENK.lacivert} hiza="orta" />
      {[{ bas: tTedavi, m: "TREAT DIABETES" }, { bas: tA1c, m: "LOWER A1C" }].map((r, i) => {
        const [sc, a] = pop(t, r.bas, 0.5);
        return (
          <div key={r.m} style={{ position: "absolute", left: 1180, top: 400 + i * 150, width: 600, height: 118, opacity: a,
            transform: `scale(${sc})`, display: "flex", alignItems: "center", gap: 28, paddingLeft: 34, boxSizing: "border-box",
            background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 24 }}>
            <div style={{ position: "relative", width: 60, height: 60, flexShrink: 0 }}>
              <Ikon t={t} bas={r.bas} ad="carpi" x={30} y={30} boyut={60} zemin={RENK.mercan} />
            </div>
            <span style={{ fontFamily: ANTON, fontSize: 54, color: RENK.lacivert, whiteSpace: "nowrap" }}>{r.m}</span>
          </div>
        );
      })}
    </>
  );
};

export default S57;
