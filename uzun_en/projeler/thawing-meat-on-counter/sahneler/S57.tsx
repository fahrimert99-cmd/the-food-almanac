import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/55", kirp: [820, 460, 1340, 850] },
        { gorsel: "tam/56", kirp: [470, 420, 1350, 1080] },
      ]} />
      <div style={{
        position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "18px 46px", fontFamily: INTER,
        fontWeight: 800, fontSize: 36, letterSpacing: 4,
      }}>SUBSCRIBE</div>
    </>
  );
};

export default S57;
