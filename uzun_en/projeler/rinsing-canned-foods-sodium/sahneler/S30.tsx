// Sahne 30 — her biçim bir şey kaybeder.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1780])}>
        <Etiket t={t} bas={K(0, "Canning")} capa={[880, 420]} konum={[1020, 180]} metin="CANNED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "fresh produce")} capa={[330, 400]} konum={[210, 140]} metin="FRESH" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1860} y={250} boyut={84} hiza="sag" />
      <Liste t={t} x={1190} y={470} aralik={130} boyut={32} genislik={690} isaret="carpi"
        ogeler={[{ bas: K(0, "vitamin C"), metin: "Canning: some vitamin C lost", renk: RENK.mercan }]} />
      <Liste t={t} x={1190} y={600} boyut={32} genislik={690} isaret="onay"
        ogeler={[{ bas: K(1, "Fiber"), metin: "Fiber and many minerals hold up" }]} />
      <Liste t={t} x={1190} y={730} boyut={32} genislik={690} isaret="carpi"
        ogeler={[{ bas: K(2, "loses"), metin: "Fresh: loses vitamin C as it waits", renk: RENK.altin }]} />
    </>
  );
};

export default S30;
