// Sahne 11 — kâğıt üzerinde umut verici, ama kanıt için deneme gerek.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(2, "trial")} capa={[1240, 200]} konum={[1630, 250]} metin="NEEDS A TRIAL" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "promising profile")} metin="PROMISING ON PAPER" x={80} y={185} boyut={92} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "not the same")} metin="IS NOT THE SAME AS" x={84} y={292} boyut={38} renk={RENK.gri} font="inter" />
      <Baslik t={t} bas={K(1, "proven result")} metin="PROVEN" x={80} y={400} boyut={110} renk={RENK.mercan} />
    </>
  );
};

export default S11;
