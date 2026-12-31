// Sahne 56 — kapanış kartı.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(2, "See you") - 0.15;
  const [sa, aa] = pop(t, K(0, "subscribe"), 0.5);
  const [sb, ab] = pop(t, K(2, "See you"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} />
      {[{ sc: sa, al: aa * sol(t, gec), m: "SUBSCRIBE" }, { sc: sb, al: ab, m: "SEE YOU IN THE NEXT ONE" }].map((o) => (
        <div key={o.m} style={{ position: "absolute", left: 960, top: 790, transform: `translate(-50%, 0) scale(${o.sc})`, opacity: o.al }}>
          <Hap metin={o.m} renk={RENK.mercan} boyut={34} />
        </div>
      ))}
    </>
  );
};

export default S56;
