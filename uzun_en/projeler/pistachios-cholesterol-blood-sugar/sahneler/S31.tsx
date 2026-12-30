// Sahne 31 — sınırlar: küçük, tek öğün; ek kalori; yıllar hakkında bir şey söylemez.
import React from "react";
import { AdimAkisi, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOtur = K(2, "one sitting");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "calories")} capa={[1190, 630]} konum={[1640, 660]} metin="ADDED CALORIES" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={50} y={240} aralik={100} boyut={34} isaret="nokta" genislik={440} ogeler={[
        { bas: K(0, "tiny study"), metin: "TINY STUDY", renk: RENK.altin },
        { bas: K(0, "healthy people"), metin: "HEALTHY PEOPLE", renk: RENK.altin },
        { bas: K(0, "single meal"), metin: "SINGLE MEAL", renk: RENK.altin },
      ]} />
      <AdimAkisi t={t} x={640} y={110} boyut={32} numarali={false} adimlar={[
        { bas: tOtur, metin: "✓ ONE SITTING", renk: RENK.yesil },
      ]} />
      <AdimAkisi t={t} x={1310} y={110} boyut={32} numarali={false} adimlar={[
        { bas: K(2, "over the years") , metin: "? OVER THE YEARS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S31;
