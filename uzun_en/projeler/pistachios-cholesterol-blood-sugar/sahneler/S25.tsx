// Sahne 25 — ilacı bırakma: fıstık tedavinin yanında durur, yerine geçmez.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, SP, RENK, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [20, 40, 1860], [50, 80, 1760])}>
        <Etiket t={t} bas={K(0, "cholesterol medicine")} capa={[420, 540]} konum={[330, 270]} metin="MEDICINE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "Pistachios")} capa={[990, 780]} konum={[720, 900]} metin="PISTACHIOS" renk={RENK.yesil} />
      </Kamera>
      {/* sağdaki panel görselin renk dikişini de yumuşatır */}
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={800} />
      <BaslikBlok t={t} bas={K(0, "never")} satirlar={m.baslik!.satirlar} x={1860} y={240} boyut={116} hiza="sag" />
      <Liste t={t} x={1290} y={500} aralik={124} boyut={34} isaret="nokta" genislik={590} ogeler={[
        { bas: K(0, "stop or skip"), metin: "Don't stop or skip it", renk: RENK.mercan },
        { bas: K(1, "beside"), metin: "Beside treatment, not instead" },
        { bas: K(2, "let your doctor"), metin: "Your doctor decides on prescriptions" },
      ]} />
    </>
  );
};

export default S25;
