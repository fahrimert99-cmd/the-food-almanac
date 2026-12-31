// Sahne 13 — iki uyarı: finansman ve istatistiksel belirsizlik (iki köşe kartı).
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; altBas: number; x: number; no: string; ust: string; metin: string }> = ({
  t, bas, altBas, x, no, ust, metin,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const [, a2] = pop(t, altBas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 210, width: 540, boxSizing: "border-box", padding: "20px 28px 24px", opacity: al,
      transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26,
      boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>
        <span style={{ background: RENK.altin, color: "#fff", borderRadius: "50%", width: 48, height: 48, display: "flex",
          alignItems: "center", justifyContent: "center" }}>{no}</span>
        {ust}
      </div>
      <div style={{ marginTop: 12, fontWeight: 600, fontSize: 32, lineHeight: 1.3, color: RENK.murekkep, opacity: a2 }}>{metin}</div>
    </div>
  );
};

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      <Baslik t={t} bas={K(0, "Two cautions")} metin="TWO CAUTIONS" x={960} y={140} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Kart t={t} bas={K(1, "canned bean company")} altBas={K(1, "helped pay")} x={60} no="1" ust="FUNDING"
        metin="A canned bean company helped pay for a published summary" />
      <Kart t={t} bas={K(2, "extra drop")} altBas={K(2, "too small")} x={1320} no="2" ust="CERTAINTY"
        metin="Rinsing's extra drop: too small to be statistically certain" />
    </>
  );
};

export default S13;
