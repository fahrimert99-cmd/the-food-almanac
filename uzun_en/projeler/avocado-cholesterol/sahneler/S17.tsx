// Sahne 17 — terazi dengede: karın yağı, karaciğer yağı ve iltihapta anlamlı fark yok.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const satirlar = [
    { bas: K(1, "visceral fat"), ad: "VISCERAL FAT" },
    { bas: K(2, "Liver fat"), ad: "LIVER FAT" },
    { bas: K(2, "inflammation"), ad: "INFLAMMATION MARKER" },
  ];
  const [sa, aa] = pop(t, K(1, "After six months"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 30, 1800])} />
      <BaslikBlok t={t} bas={K(0, "did not")} satirlar={b.satirlar} x={1480} y={190} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 1480, top: 395, transform: `translateX(-50%) scale(${sa})`, opacity: aa, background: RENK.lacivert,
        color: "#fff", borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, whiteSpace: "nowrap" }}>
        AFTER SIX MONTHS
      </div>
      {satirlar.map((r, i) => {
        const [sc, al] = pop(t, r.bas, 0.5);
        return (
          <div key={r.ad} style={{ position: "absolute", left: 1150, top: 500 + i * 130, width: 660, height: 104, boxSizing: "border-box",
            opacity: al, transform: `scale(${sc})`, display: "flex", alignItems: "center", gap: 22, padding: "0 24px", background: "#FCF8EC",
            border: `3px solid ${RENK.lacivert}`, borderRadius: 22, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
            <span style={{ fontFamily: ANTON, fontSize: 70, lineHeight: 1, color: RENK.altin }}>=</span>
            <div style={{ fontFamily: INTER, color: RENK.lacivert }}>
              <div style={{ fontWeight: 800, fontSize: 32, letterSpacing: 1 }}>{r.ad}</div>
              <div style={{ fontWeight: 600, fontSize: 24, color: RENK.koyuYesil }}>no meaningful difference between groups</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default S17;
