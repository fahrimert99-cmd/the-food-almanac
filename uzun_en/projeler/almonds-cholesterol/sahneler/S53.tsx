// Sahne 53 — ağaç yemişi alerjisi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [30, 40, 1790])}>
        <Etiket t={t} bas={K(0, "Almonds")} metin="ALMONDS" renk={RENK.altin} capa={[400, 520]} konum={[150, 300]} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "tree nuts")} satirlar={s.meta.baslik!.satirlar} x={960} y={220} boyut={150} />
      <Not t={t} bas={K(0, "major food")} metin="A major food allergen" x={966} y={460} boyut={42} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={966} y={580} aralik={130} boyut={38} genislik={860} isaret="carpi"
        ogeler={[{ bas: K(1, "Avoid"), metin: "Avoid with a tree nut allergy", renk: RENK.mercan }]} />
      <Liste t={t} x={966} y={710} boyut={38} genislik={860} isaret="onay"
        ogeler={[{ bas: K(1, "unless"), metin: "Unless an allergy specialist has told you otherwise", renk: RENK.yesil }]} />
    </>
  );
};

export default S53;
