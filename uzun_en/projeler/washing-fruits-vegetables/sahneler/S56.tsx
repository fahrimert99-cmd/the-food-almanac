// Sahne 56 — özet kartı (RECAP).
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/57", kirp: [800, 370, 1520, 910] },
  { gorsel: "tam/58", kirp: [850, 210, 1650, 810] },
  { gorsel: "tam/59", kirp: [390, 300, 1030, 780] },
];

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "recap"), 0.45);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, width: 80, height: 80, borderRadius: "50%", background: RENK.yesil,
        display: "flex", alignItems: "center", justifyContent: "center", opacity: al, transform: `scale(${sc})`, fontFamily: INTER }}>
        <IkonYol ad="onay" boyut={48} renk="#fff" />
      </div>
    </>
  );
};

export default S56;
