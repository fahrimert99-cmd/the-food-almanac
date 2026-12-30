import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(1, "cooking")} capa={[620, 750]} konum={[1180, 870]} metin="COOKING" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "heat")} satirlar={s.meta.baslik!.satirlar} x={1110} y={200} boyut={112} />
      <Not t={t} bas={K(1, "German agency")} metin="German risk agency (BfR):" x={1120} y={425} boyut={32} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1120} y={500} aralik={116} boyut={36} isaret="nokta" genislik={760} ogeler={[
        { bas: K(1, "most mold toxins"), metin: "Most mold toxins survive cooking and frying", renk: RENK.mercan },
        { bas: K(2, "kill the mold"), metin: "Mold may die, the poison can stay", renk: RENK.mercan },
        { bas: K(3, "Marinating"), metin: "Acidic marinades won't remove them", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S42;
