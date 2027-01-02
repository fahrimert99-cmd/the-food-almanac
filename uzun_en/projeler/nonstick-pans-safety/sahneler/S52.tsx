// Sahne 52 — özet: PTFE kaplama, PFOA yardımcı kimyasal, 2015.
import React from "react";
import { ANTON, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kartlar = [
    { bas: K(0, "PTFE"), ad: "PTFE", alt: "THE COATING", altBas: K(0, "the coating"), x: 360, renk: RENK.koyuYesil },
    { bas: K(0, "PFOA"), ad: "PFOA", alt: "USED TO MAKE IT", altBas: K(0, "used to make"), x: 1130, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])} />
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        const [, al2] = pop(t, k.altBas, 0.4);
        return (
          <div key={k.ad} style={{ position: "absolute", left: k.x, top: 56, width: 430, transform: `translateX(-50%) scale(${sc})`,
            opacity: al, textAlign: "center", background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 26,
            padding: "4px 12px 14px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 76, lineHeight: 1.15, color: k.renk }}>{k.ad}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert, opacity: al2 }}>{k.alt}</div>
          </div>
        );
      })}
      <VurguRozet t={t} bas={K(1, "2015")} vurgu="BY 2015" not="PFOA PHASE-OUT, MAKERS REPORTED" x={960} y={752} genislik={540} boyut={96} />
    </>
  );
};

export default S52;
