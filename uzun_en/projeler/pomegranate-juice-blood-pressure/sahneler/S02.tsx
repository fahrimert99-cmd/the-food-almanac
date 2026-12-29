// Sahne 2 — şişe ve kum saati: etkinin ne kadar sürdüğü belirsiz.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [0, 0, 1900])}>
        <Etiket t={t} bas={K(0, "how long")} capa={[1225, 420]} konum={[1670, 360]} metin="HOW LONG?" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(0, "the bottle")} capa={[540, 640]} konum={[260, 640]} metin="THE BOTTLE" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "catch")} metin="THE CATCH" x={70} y={250} boyut={96} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "won't tell")} metin="WON'T SAY" x={1690} y={680} boyut={76} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S02;
