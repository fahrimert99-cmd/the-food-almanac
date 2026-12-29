// Sahne 54 — bütün beslenme düzeni: sağ panelde liste, sonra cevizli tezgâh.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const MADDELER: [string, string][] = [
  ["enough fiber", "ENOUGH FIBER"],
  ["plenty of plant", "PLANT FOODS"],
  ["less red meat", "LESS RED MEAT"],
  ["staying active", "STAYING ACTIVE"],
  ["a healthy weight", "HEALTHY WEIGHT"],
  ["not smoking", "NOT SMOKING"],
];

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "Nuts");
  const cik = son - 0.45;
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [66, 37, 1788], [110, 62, 1700])}>
        <Etiket t={t} bas={son} capa={[1590, 560]} konum={[1610, 330]} metin="NUTS" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6)) * sol(t, cik)} taraf="sag" genislik={780} />
      <Baslik t={t} bas={K(0, "whole pattern")} bitis={cik} metin="THE WHOLE PATTERN" x={1860} y={180} boyut={68}
        hiza="sag" renk={RENK.koyuYesil} />
      <Liste t={t} x={1320} y={270} aralik={96} boyut={36} isaret="onay" genislik={560}
        ogeler={MADDELER.map(([ifade, metin]) => ({ bas: K(0, ifade), metin, bitis: cik }))} />
      <BaslikBlok t={t} bas={K(1, "can have a place")} satirlar={["A PLACE", "IN THE PATTERN"]} x={80} y={130} boyut={74} />
    </>
  );
};

export default S54;
