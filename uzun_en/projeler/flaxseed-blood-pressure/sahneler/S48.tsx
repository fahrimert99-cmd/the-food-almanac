// Sahne 48 — yan etkiler: üç basamak (yaygın, doktora danış, hemen yardım).
import React from "react";
import { INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kartlar = [
    { bas: K(0, "Gas"), ust: "COMMON", renk: RENK.koyuYesil, y: 120, maddeler: [["Gas", K(0, "Gas")], ["Bloating", K(0, "bloating")]],
      not: { metin: "especially after a sudden large amount", bas: K(0, "especially") } },
    { bas: K(1, "Stop"), ust: "STOP, GET MEDICAL ADVICE", renk: RENK.altin, y: 360,
      maddeler: [["Stomach pain", K(1, "stomach pain")], ["Change in bowel habits", K(1, "change in bowel")]], not: null },
    { bas: K(2, "Chest"), ust: "GET HELP RIGHT AWAY", renk: RENK.mercan, y: 600,
      maddeler: [["Chest pain", K(2, "Chest pain")], ["Vomiting", K(2, "vomiting")], ["Trouble swallowing", K(2, "trouble swallowing")],
        ["Trouble breathing", K(2, "breathing")]], not: null },
  ] as const;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 40, 1820])} />
      {kartlar.map((k) => {
        const a = eout(ilerle(t, k.bas, 0.5));
        return (
          <div key={k.ust} style={{ position: "absolute", left: 1420, top: k.y, width: 440, opacity: a,
            transform: `translateX(${(1 - a) * 30}px)`, background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 22,
            padding: "14px 24px 18px", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert,
            boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ fontSize: 24, color: k.renk, letterSpacing: 1, marginBottom: 4 }}>{k.ust}</div>
            {k.maddeler.map(([m, b]) => (
              <div key={m} style={{ fontSize: 32, lineHeight: 1.4, opacity: eout(ilerle(t, b, 0.4)) }}>{m}</div>
            ))}
            {k.not && <div style={{ fontSize: 22, fontWeight: 600, marginTop: 6, opacity: eout(ilerle(t, k.not.bas, 0.4)) }}>{k.not.metin}</div>}
          </div>
        );
      })}
      <Ikon t={t} bas={K(2, "right away")} ad="uyari" x={1840} y={600} zemin={RENK.mercan} boyut={72} />
    </>
  );
};

export default S48;
