// Sahne 42: bölüm kartı — tavayı tut mu, değiştir mi?
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/43", kirp: [1000, 400, 1800, 1000] },
  { gorsel: "tam/44", kirp: [180, 150, 1260, 960] },
  { gorsel: "tam/45", kirp: [460, 340, 1370, 1022] },
];

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [{ m: "NO FIRM US RULE", bas: K(1, "no firm rule") }, { m: "EXPERTS DISAGREE", bas: K(1, "disagree") }];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.m} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
              borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5,
              color: RENK.lacivert, whiteSpace: "nowrap" }}>{h.m}</div>
          );
        })}
      </div>
    </>
  );
};

export default S42;
