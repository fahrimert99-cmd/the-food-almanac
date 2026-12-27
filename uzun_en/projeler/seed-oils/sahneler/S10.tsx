// Sahne 10 — temel yağ asidi: vücut yapamaz, besinden gelir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [30, 60, 1780])}>
        <Etiket t={t} bas={K(1, "seed oils")} capa={[760, 500]} konum={[960, 250]} metin="SEED OILS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "nuts")} capa={[420, 520]} konum={[300, 300]} metin="NUTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "and seeds") + 0.25} capa={[640, 715]} konum={[900, 885]} metin="SEEDS" renk={RENK.yesil} />
      </Kamera>
      <Not t={t} bas={K(0, "Linoleic acid")} metin="LINOLEIC ACID" x={1500} y={200} hiza="orta" boyut={34} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "essential") - 0.1} satirlar={b.satirlar} x={1500} y={330} boyut={120} hiza="orta" />
      <Liste t={t} x={1180} y={580} boyut={38} isaret="carpi" genislik={700} ogeler={[
        { bas: K(0, "cannot make"), metin: "YOUR BODY CAN'T MAKE IT", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1180} y={680} boyut={38} isaret="onay" genislik={700} ogeler={[
        { bas: K(0, "get it from food") - 0.3, metin: "GET IT FROM FOOD", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S10;
