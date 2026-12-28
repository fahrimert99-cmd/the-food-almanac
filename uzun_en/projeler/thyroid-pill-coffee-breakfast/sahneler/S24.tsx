// Sahne 24 — yatmadan önce: yemekten en az 3 saat sonra.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tGece = K(1, "If you snack late");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1780])}>
        <Etiket t={t} bas={K(0, "evening meal")} capa={[640, 720]} konum={[1130, 860]} metin="EVENING MEAL" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={860} opak={0.6} />
      <Not t={t} bas={K(0, "Bedtime")} metin="BEDTIME DOSE" x={1180} y={180} boyut={32} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "three hours") - 0.1} satirlar={b.satirlar} x={1180} y={300} boyut={110} />
      <Not t={t} bas={K(0, "at least")} metin="at least" x={1180} y={490} boyut={36} />
      <Not t={t} bas={tGece} metin="It may not suit you if:" x={1180} y={590} boyut={36} agirlik={800} />
      <Liste t={t} x={1180} y={660} aralik={90} boyut={36} genislik={680} isaret="nokta" ogeler={[
        { bas: K(1, "snack late"), metin: "You snack late", renk: RENK.mercan },
        { bas: K(1, "take calcium"), metin: "Calcium at night", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S24;
