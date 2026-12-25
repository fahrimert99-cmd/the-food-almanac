// Sahne 43 — bölüm kartı: beş patates alışkanlığı.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/45", kirp: [80, 120, 1160, 930] },
        { gorsel: "tam/48", kirp: [440, 200, 1680, 1130] },
        { gorsel: "tam/44", kirp: [100, 370, 1140, 1150] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n) => {
          const [sc, al] = pop(t, K(1, "five") + (n - 1) * 0.14, 0.45);
          return (
            <div key={n} style={{ width: 72, height: 72, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40, transform: `scale(${sc})`, opacity: al }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S43;
