// Sahne 59 — özet: porsiyon, sodyum, yerine geçtiği şey.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const maddeler = [
    { bas: K(0, "portions"), metin: "NEAR AN OUNCE", renk: RENK.yesil },
    { bas: K(0, "watch"), metin: "WATCH SODIUM", renk: RENK.altin },
    { bas: K(0, "think"), metin: "WHAT IT REPLACES", renk: RENK.koyuYesil },
  ];
  const [sc, a] = pop(t, K(1, "matters"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "cheese is")} capa={[990, 540]} konum={[300, 390]} metin="CHEESE" renk={RENK.altin} boyut={34} />
      </Kamera>
      {maddeler.map((m, i) => {
        const [k, al] = pop(t, m.bas, 0.5);
        return (
          <div key={m.metin} style={{ position: "absolute", left: 90 + i * 590, top: 96, width: 560, height: 90, opacity: al,
            transform: `scale(${k})`, display: "flex", alignItems: "center", gap: 20, paddingLeft: 22, boxSizing: "border-box",
            background: "#FCF8EC", border: `4px solid ${m.renk}`, borderRadius: 999, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <span style={{ width: 62, height: 62, flex: "none", borderRadius: "50%", background: m.renk, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 36 }}>{i + 1}</span>
            <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert, whiteSpace: "nowrap" }}>{m.metin}</span>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 460, top: 830, width: 1000, padding: "6px 0 12px", textAlign: "center", opacity: a,
        transform: `scale(${sc})`, background: RENK.lacivert, borderRadius: 26, fontFamily: ANTON, fontSize: 60, lineHeight: 1.35, color: "#fff" }}>
        MORE THAN ANY SINGLE SLICE
      </div>
    </>
  );
};

export default S59;
