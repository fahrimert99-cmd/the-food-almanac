// Sahne 3 — videonun üç sorusu (büyüteç ve kutu)
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 40, 1780])} />
      <BaslikBlok t={t} bas={0.1} satirlar={["BY THE", "END"]} x={80} y={360} boyut={120} />
      <Liste t={t} x={1320} y={300} aralik={140} boyut={32} genislik={560} ogeler={[
        { bas: K(0, "who should not switch"), metin: "WHO SHOULD NOT SWITCH", renk: RENK.mercan },
        { bas: K(0, "read the label"), metin: "HOW TO READ THE LABEL", renk: RENK.altin },
        { bas: K(0, "ask your pharmacist"), metin: "WHAT TO ASK YOUR PHARMACIST" },
      ]} />
    </>
  );
};

export default S03;
