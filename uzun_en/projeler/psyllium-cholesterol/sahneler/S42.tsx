// Sahne 42 — önce su: en az 8 ons, hemen iç.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1800])}>
        <Etiket t={t} bas={K(0, "water")} metin="WATER" capa={[720, 680]} konum={[1010, 780]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "glass")} metin="GLASS READY" capa={[290, 830]} konum={[1000, 900]} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "each dose")} satirlar={b.satirlar} x={1460} y={180} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "8 ounces")} vurgu={b.vurgu!} not={b.not} x={1460} y={270} genislik={520} boyut={130} />
      <Liste t={t} x={1180} y={560} aralik={92} boyut={36} isaret="onay" genislik={660} ogeler={[
        { bas: K(1, "more for a bigger dose"), metin: "Bigger dose, more water" },
        { bas: K(1, "drink it"), metin: "Drink it right away" },
        { bas: K(1, "before it thickens"), metin: "Before it thickens", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S42;
