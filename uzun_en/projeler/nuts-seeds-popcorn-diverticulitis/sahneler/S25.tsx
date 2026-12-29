// Sahne 25 — gözlemsel çalışma: atama yok, başka farklar olabilir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(2, "eat nuts")} capa={[1030, 570]} konum={[1100, 320]} metin="NUT EATERS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "observational")} satirlar={["OBSERVED,", "NOT TESTED"]} x={1860} y={200} boyut={92} hiza="sag" />
      <Liste t={t} x={1390} y={420} boyut={34} genislik={490} isaret="carpi"
        ogeler={[{ bas: K(1, "assigned"), metin: "No one was assigned popcorn", renk: RENK.mercan, bitis: c[2].bas - 0.25 }]} />
      <Not t={t} bas={K(2, "may differ")} metin="THEY MAY ALSO DIFFER IN" x={1390} y={420} boyut={28} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1390} y={490} boyut={42} aralik={96} genislik={490} isaret="nokta"
        ogeler={[
          { bas: K(2, "exercise"), metin: "EXERCISE" },
          { bas: K(2, "weight"), metin: "WEIGHT" },
          { bas: K(2, "smoking"), metin: "SMOKING" },
        ]} />
    </>
  );
};

export default S25;
