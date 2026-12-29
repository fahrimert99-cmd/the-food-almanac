// Sahne 41 — doktoru hemen ara: belirtiler söylendikçe listelenir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        {/* görseldeki dikey dikiş izini ve sağdaki ton farkını örter (masa x=1225'te biter) */}
        <div style={{ position: "absolute", left: 1226, top: 0, width: 694, height: 1080,
          background: `linear-gradient(to right, rgba(247,246,239,0) 0px, rgb(247,246,239) 12px)` }} />
        <Etiket t={t} bas={K(0, "promptly")} capa={[560, 250]} konum={[560, 120]} metin="CALL PROMPTLY" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={s.meta.baslik!.satirlar} x={1580} y={210} boyut={110} hiza="orta" />
      <Liste t={t} x={1300} y={470} aralik={112} boyut={32} isaret="nokta" genislik={610} ogeler={[
        { bas: K(0, "belly pain"), metin: "WORSE OR LASTING BELLY PAIN", renk: RENK.mercan },
        { bas: K(0, "fever"), metin: "FEVER OR SHIVERS", renk: RENK.mercan },
        { bas: K(0, "blood in"), metin: "BLOOD IN STOOL", renk: RENK.mercan },
        { bas: K(0, "vomiting"), metin: "VOMITING, FLUIDS WON'T STAY DOWN", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S41;
