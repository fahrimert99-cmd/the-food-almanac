// Sahne 24 — sonuç: endişe makul, maruziyeti azalt, yemeğin tadını çıkar.
import React from "react";
import { BaslikBlok, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYer = K(0, "where does that"), tEndise = K(1, "The concern"), tBurger = K(1, "a single charred"),
    tUyku = K(1, "not something"), tAzalt = K(2, "lower your exposure"), tKolay = K(2, "where it is easy"), tKeyif = K(2, "keep enjoying");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [60, 70, 1760])} />
      <Panel a={eout(ilerle(t, 0.1, 0.5))} taraf="sag" genislik={860} />
      <BaslikBlok t={t} bas={tYer - 0.1} bitis={tEndise - 0.1} satirlar={["WHERE DOES THAT", "LEAVE US?"]} x={1850} y={400} boyut={92} hiza="sag" />
      <Liste t={t} x={1290} y={230} aralik={112} boyut={34} genislik={600} isaret="nokta" ogeler={[
        { bas: tEndise, metin: "THE CONCERN IS REASONABLE", renk: RENK.altin },
        { bas: tBurger, metin: "ONE CHARRED BURGER?", renk: RENK.lacivert },
        { bas: tUyku, metin: "DON'T LOSE SLEEP OVER IT" },
      ]} />
      <Liste t={t} x={1290} y={590} aralik={105} boyut={34} genislik={500} isaret="onay" ogeler={[
        { bas: tAzalt, metin: "LOWER YOUR EXPOSURE" },
        { bas: tKolay, metin: "WHERE IT'S EASY" },
        { bas: tKeyif, metin: "KEEP ENJOYING MEALS" },
      ]} />
    </>
  );
};

export default S24;
