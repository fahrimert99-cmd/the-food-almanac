import React from "react";
import { BolumKarti, INTER, RENK, kelimeZamani, pop, type SP } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.6);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/53", kirp: [520, 420, 1000, 780] },
        { gorsel: "tam/55", kirp: [230, 300, 1030, 900] },
        { gorsel: "tam/54", kirp: [250, 200, 850, 650] },
      ]} />
      {/* abone ol hapı */}
      <div style={{ position: "absolute", left: 140, top: 760, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "18px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 4, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S56;
