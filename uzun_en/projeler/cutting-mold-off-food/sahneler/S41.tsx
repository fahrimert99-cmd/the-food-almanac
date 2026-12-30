import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "moldy item")} capa={[640, 560]} konum={[950, 800]} metin="MOLDY ITEM" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "sniff")} satirlar={s.meta.baslik!.satirlar} x={1010} y={240} boyut={120} />
      <Liste t={t} x={1020} y={500} aralik={118} boyut={38} isaret="carpi" genislik={840} ogeler={[
        { bas: K(1, "respiratory"), metin: "Can cause respiratory trouble", renk: RENK.mercan },
        { bas: K(2, "normal smell"), metin: "A normal smell can't rule out a toxin", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S41;
