// Sahne 45 — kimler kullanmamalı / önce doktora sormalı.
import React from "react";
import { BaslikBlok, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a1 = K(1, "Check");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])} />
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={700} opak={0.96} />
      <BaslikBlok t={t} bas={K(0, "Don't use")} bitis={a1 - 0.25} satirlar={["TROUBLE", "SWALLOWING?", "DON'T USE IT"]} x={1640} y={300}
        boyut={96} hiza="orta" renkler={[RENK.lacivert, RENK.lacivert, RENK.mercan]} />
      <BaslikBlok t={t} bas={a1} satirlar={["ASK A DOCTOR", "FIRST"]} x={1640} y={180} boyut={84} hiza="orta" />
      <Liste t={t} x={1420} y={360} aralik={92} boyut={30} isaret="nokta" genislik={470} ogeler={[
        { bas: K(1, "belly pain"), metin: "Belly pain", renk: RENK.altin },
        { bas: K(1, "nausea"), metin: "Nausea", renk: RENK.altin },
        { bas: K(1, "past bowel"), metin: "Past bowel blockage", renk: RENK.altin },
        { bas: K(1, "change in bowel"), metin: "Habit change, 2+ weeks", renk: RENK.altin },
        { bas: K(2, "Bleeding"), metin: "Bleeding: get medical care", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S45;
