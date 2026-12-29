// Sahne 41 — bölüm kartı: kemikler için beş adım (PART 6).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/42", kirp: [100, 130, 1140, 910] },
  { gorsel: "tam/44", kirp: [480, 480, 1200, 1020] },   // ilaç şişesi (sahte yazı) dışarıda
  { gorsel: "tam/45", kirp: [180, 450, 980, 1050] },
];

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "five");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const [sc, al] = pop(t, bas + i * 0.13, 0.45);
          return (
            <div key={n} style={{ width: 76, height: 76, borderRadius: "50%", background: RENK.yesil, color: "#fff", transform: `scale(${sc})`,
              opacity: al, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 36 }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S41;
