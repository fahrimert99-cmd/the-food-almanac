// Sahne 49 — güvenlik notu: sıvı kısıtlaması olanlar doktora danışsın.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 10, 1890], [30, 30, 1800])}>
        <Etiket t={t} bas={K(1, "doctor")} capa={[620, 660]} konum={[1010, 880]} metin="YOUR DOCTOR" renk={RENK.yesil} boyut={30} />
        <Etiket t={t} bas={K(1, "extra glasses")} capa={[780, 210]} konum={[640, 105]} metin="EXTRA GLASSES" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Baslik t={t} bas={0.3} metin={s.meta.baslik!.satirlar[0]} x={1230} y={220} boyut={116} renk={RENK.lacivert} />
      <Liste t={t} x={1240} y={360} boyut={38} aralik={108} genislik={700} isaret="nokta" ogeler={[
        { bas: K(1, "heart failure"), metin: "Heart failure", renk: RENK.mercan },
        { bas: K(1, "advanced kidney"), metin: "Advanced kidney disease", renk: RENK.mercan },
        { bas: K(1, "told to limit"), metin: "Told to limit fluids", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(1, "check with")} metin={s.meta.baslik!.not!} x={1240} y={720} boyut={46} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S49;
