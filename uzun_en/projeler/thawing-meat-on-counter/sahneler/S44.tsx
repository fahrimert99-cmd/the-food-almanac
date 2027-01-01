// Sahne 44
import React from "react";
import { BolumKarti, INTER, Ikon, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "back in the freezer"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/45", kirp: [240, 300, 1040, 900] },
        { gorsel: "tam/46", kirp: [180, 480, 980, 1080] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, opacity: al, background: RENK.lacivert,
        color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>
        BACK IN THE FREEZER?
      </div>
      <Ikon t={t} bas={K(2, "freezer")} ad="soru" x={700} y={823} zemin={RENK.altin} boyut={80} />
    </>
  );
};

export default S44;
