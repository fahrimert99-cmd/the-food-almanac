// Sahne 41 — demans için kanıtlanmadı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [20, 90, 1760])}>
        {/* havada duran garip şişeyi kâğıt yamayla ört */}
        <div style={{ position: "absolute", left: 425, top: 30, width: 180, height: 448, background: kagit(1), borderRadius: 60,
          boxShadow: `0 0 16px 12px ${kagit(1)}` }} />
        <Etiket t={t} bas={K(0, "mushrooms")} capa={[480, 545]} konum={[500, 300]} metin="MUSHROOMS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "No trial")} satirlar={["NOT PROVEN", "FOR DEMENTIA"]} x={1040} y={230} boyut={112} />
      <Not t={t} bas={K(0, "mushroom pills")} metin="mushrooms or mushroom pills" x={1044} y={430} boyut={36} />
      <Liste t={t} x={1044} y={520} aralik={110} boyut={52} isaret="carpi" genislik={700} ogeler={[
        { bas: K(0, "prevent"), metin: "PREVENT", renk: RENK.mercan },
        { bas: K(0, "treat"), metin: "TREAT", renk: RENK.mercan },
        { bas: K(0, "reverse"), metin: "REVERSE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S41;
