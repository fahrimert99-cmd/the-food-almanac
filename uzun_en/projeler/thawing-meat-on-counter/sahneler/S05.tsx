// Sahne 5 — bölüm kartı: tehlike bölgesi.
import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(1, "danger zone"), 0.8));
  const [sc, al] = pop(t, K(1, "kitchen"), 0.6);
  // 40–140°F bandı; işaret yalnızca "mutfak bandın içinde" der, sayı vermez
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/06", kirp: [0, 200, 1068, 1000] },
        { gorsel: "tam/07", kirp: [60, 50, 1160, 875] },
        { gorsel: "tam/08", kirp: [40, 160, 1160, 1000] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 840, width: 760, height: 30, borderRadius: 15, opacity: a,
        background: "#E4DDCB" }}>
        <div style={{ position: "absolute", left: 120, top: 0, height: 30, width: 520 * a, borderRadius: 15, background: RENK.mercan }} />
      </div>
      {[[260, "40°F"], [780, "140°F"]].map(([x, m]) => (
        <div key={m} style={{ position: "absolute", left: x as number, top: 882, transform: "translateX(-50%)", opacity: a,
          fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{m}</div>
      ))}
      <div style={{ position: "absolute", left: 420, top: 788, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "6px 20px", fontFamily: INTER, fontWeight: 800,
        fontSize: 24, letterSpacing: 2, whiteSpace: "nowrap" }}>YOUR KITCHEN ▾</div>
    </>
  );
};

export default S05;
