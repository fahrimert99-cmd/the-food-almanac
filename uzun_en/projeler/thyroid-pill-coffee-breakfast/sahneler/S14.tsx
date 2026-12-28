// Sahne 14 — çalışmanın sınırları.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(2, "coffee")} capa={[960, 800]} konum={[700, 920]} metin="COFFEE" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.7))} genislik={960} />
      <Baslik t={t} bas={K(0, "tiny")} metin="SMALL STUDY" x={1480} y={180} boyut={108} renk={RENK.lacivert} hiza="orta" />
      <Liste t={t} x={1120} y={310} aralik={140} boyut={36} isaret="nokta" genislik={760} ogeler={[
        { bas: K(0, "single"), metin: "SINGLE DOSES, TABLETS", renk: RENK.altin },
        { bas: K(1, "one hour"), metin: "TESTED 1 HOUR, NOT 30 MIN", renk: RENK.lacivert },
        { bas: K(2, "half an hour"), metin: "30 MIN: CAN'T SAY IT'S ENOUGH", renk: RENK.mercan },
        { bas: K(3, "already"), metin: "PATIENTS ALREADY HAD TROUBLE", renk: RENK.altin },
        { bas: K(3, "others"), metin: "OTHERS MAY REACT DIFFERENTLY", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S14;
