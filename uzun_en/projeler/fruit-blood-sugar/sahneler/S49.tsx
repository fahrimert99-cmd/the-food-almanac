// Sahne 49 — bölüm kartı: meyve kâsesi (PART 6).
import React from "react";
import { BolumKarti, ANTON, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/50", kirp: [100, 140, 1000, 815] },
        { gorsel: "tam/53", kirp: [80, 270, 780, 795] },
        { gorsel: "tam/54", kirp: [450, 180, 1410, 900] },
      ]} />
      {[0, 1, 2, 3, 4].map((i) => {
        const [sc, al] = pop(t, K(1, "five") + i * 0.16, 0.45);
        return (
          <div key={i} style={{ position: "absolute", left: 140 + i * 92, top: 790, width: 68, height: 68, borderRadius: "50%", opacity: al,
            transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, display: "flex", alignItems: "center",
            justifyContent: "center", fontFamily: ANTON, fontSize: 34, color: RENK.lacivert }}>{i + 1}</div>
        );
      })}
    </>
  );
};

export default S49;
