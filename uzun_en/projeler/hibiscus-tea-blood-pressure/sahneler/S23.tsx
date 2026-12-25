// Sahne 23 — ince yazıyı okumak: süre, finansman, yaş ve ölçülmeyen sonuçlar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "funded")} capa={[800, 790]} konum={[900, 250]} metin="FUNDING" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={s.meta.baslik!.satirlar} x={1200} y={200} boyut={104} />
      <Liste t={t} x={1200} y={430} aralik={104} boyut={34} genislik={690} isaret="nokta" ogeler={[
        { bas: K(0, "six weeks"), metin: "ONLY SIX WEEKS", renk: RENK.mercan },
        { bas: K(0, "Celestial Seasonings"), metin: "PARTLY TEA-COMPANY FUNDED", renk: RENK.altin },
        { bas: K(0, "USDA"), metin: "ALSO THE USDA", renk: RENK.altin },
        { bas: K(1, "older than 70"), metin: "NOBODY OVER 70", renk: RENK.mercan },
        { bas: K(1, "heart attacks"), metin: "NO HEART ATTACKS TRACKED", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S23;
