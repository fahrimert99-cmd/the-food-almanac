// Sahne 47 — sade seçin: tuzsuz ve kaplamasız.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const cik = K(4, "Check") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [0, 35, 1800])}>
        <Etiket t={t} bas={K(2, "plain raw")} capa={[520, 760]} konum={[960, 830]} metin="PLAIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "Salted")} capa={[300, 340]} konum={[170, 110]} metin="SALTED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "chocolate")} capa={[860, 310]} konum={[950, 130]} metin="COATED" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Choose")} satirlar={b.satirlar} x={1180} y={200} boyut={116} />
      <Liste t={t} x={1184} y={420} aralik={92} boyut={34} isaret="onay" genislik={690} ogeler={[
        { bas: K(1, "unsalted"), metin: "Unsalted and uncoated", bitis: cik },
        { bas: K(2, "raw"), metin: "Raw or dry roasted", bitis: cik },
      ]} />
      <Liste t={t} x={1184} y={604} aralik={92} boyut={34} isaret="carpi" genislik={690} ogeler={[
        { bas: K(3, "sodium"), metin: "Salt adds sodium", renk: RENK.mercan, bitis: cik },
        { bas: K(3, "add sugar and calories"), metin: "Coatings add sugar, calories", renk: RENK.mercan, bitis: cik },
      ]} />
      <Not t={t} bas={K(4, "ingredient list")} metin="CHECK THE INGREDIENT LIST" x={1184} y={450} boyut={32} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(4, "just almonds")} satirlar={["JUST", "ALMONDS"]} x={1180} y={580} boyut={116} />
    </>
  );
};

export default S47;
