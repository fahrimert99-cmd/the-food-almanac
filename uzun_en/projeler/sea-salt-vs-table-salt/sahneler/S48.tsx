// Sahne 48: bölüm kartı (PART 6).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/49", kirp: [520, 120, 1480, 840] },
  { gorsel: "tam/50", kirp: [300, 130, 1620, 1120] },
  { gorsel: "tam/53", kirp: [80, 110, 1040, 830] },
];

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "five practical steps");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const [sc, al] = pop(t, bas + i * 0.14, 0.45);
          return (
            <div key={n} style={{ width: 76, height: 76, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff", opacity: al,
              transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER,
              fontWeight: 800, fontSize: 36 }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S48;
