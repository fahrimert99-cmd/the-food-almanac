// Sahne 51 — evde ölçüm rutini.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        <Etiket t={t} bas={K(1, "Measure")} capa={[330, 350]} konum={[560, 130]} metin="CUFF" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "write readings")} capa={[860, 800]} konum={[1010, 900]} metin="NOTEBOOK" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={760} />
      <Baslik t={t} bas={K(1, "Measure")} metin={s.meta.baslik!.satirlar[0]} x={1850} y={220} boyut={120} renk={RENK.koyuYesil} hiza="sag" />
      <Liste t={t} x={1270} y={340} aralik={110} boyut={36} genislik={610} ogeler={[
        { bas: K(2, "Sit quietly"), metin: "Sit quietly 5 minutes" },
        { bas: K(2, "same arm"), metin: "Same arm" },
        { bas: K(2, "time of day"), metin: "Same time of day" },
        { bas: K(2, "write readings"), metin: "Write readings down" },
        { bas: K(2, "a week before"), metin: "Start a week before" },
      ]} />
    </>
  );
};

export default S51;
