// Sahne 49 — kimler önce sormalı: öksürme ya da yumuşak/püre diyet.
import React from "react";
import { Etiket, Hap, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOks = K(0, "cough"), tDiyet = K(0, "soft or pureed"), tSor = K(0, "ask your doctor"), tTer = K(0, "speech therapist"), tKasik = K(0, "straight from the spoon");
  const [sc, al] = pop(t, tKasik, 0.5);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [120, 30, 1800], [160, 60, 1720])}>
        <Etiket t={t} bas={tSor} capa={[360, 650]} konum={[360, 880]} metin="ASK YOUR DOCTOR" renk={RENK.yesil} />
        <Etiket t={t} bas={tTer} capa={[1360, 330]} konum={[1665, 330]} metin="BEFORE EATING IT" renk={RENK.altin} boyut={26} />
      </Kamera>
      <div style={{ position: "absolute", left: 50, top: 80, width: 900, height: 215, borderRadius: 28, background: "rgba(251,248,241,0.94)",
        border: `3px solid ${RENK.altin}`, opacity: eout(ilerle(t, tOks - 0.1, 0.5)) }} />
      <Liste t={t} x={90} y={122} aralik={96} boyut={36} isaret="nokta" ogeler={[
        { bas: tOks, metin: "Cough while eating?", renk: RENK.mercan },
        { bas: tDiyet, metin: "Soft or pureed diet?", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 90, top: 320, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="ESPECIALLY STRAIGHT FROM THE SPOON" renk={RENK.mercan} boyut={24} />
      </div>
    </>
  );
};

export default S49;
