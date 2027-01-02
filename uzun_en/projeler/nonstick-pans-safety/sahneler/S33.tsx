// Sahne 33 — bölüm kartı: seramik, paslanmaz çelik, döküm demir.
import React from "react";
import { BolumKarti, Ikon, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/34", kirp: [130, 110, 1170, 890] },
  { gorsel: "tam/36", kirp: [90, 160, 1330, 1090] },
  { gorsel: "tam/39", kirp: [80, 70, 1340, 1015] },
];

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "avoid a PTFE");
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <Ikon t={t} bas={bas} ad="carpi" x={172} y={805} boyut={66} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 222, top: 776, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%",
        background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 28px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>
        NO PTFE COATING
      </div>
    </>
  );
};

export default S33;
