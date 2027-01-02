// Sahne 24 — BÖLÜM 3 kartı: ısı her şeyi değiştirir.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "fumes"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/27", kirp: [0, 360, 960, 1080] },
        { gorsel: "tam/26", kirp: [60, 180, 1180, 1020] },
        { gorsel: "tam/28", kirp: [40, 80, 1240, 980] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 760, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="HOT PTFE → FUMES" renk={RENK.mercan} boyut={34} />
      </div>
    </>
  );
};

export default S24;
