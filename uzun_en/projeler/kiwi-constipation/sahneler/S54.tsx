// Sahne 54 — hemen doktora gitmeyi gerektiren belirtiler
import React from "react";
import { Baslik, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!.satirlar;
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])} />
      <Baslik t={t} bas={K(0, "doctor")} metin={b[0]} x={1090} y={190} boyut={112} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "right away")} metin={`${b[1]} NOW`} x={1090} y={320} boyut={112} renk={RENK.mercan} />
      <Not t={t} bas={K(0, "not more fruit")} metin="Not more fruit." x={1096} y={400} boyut={38} />
      <Liste t={t} x={1090} y={520} aralik={120} boyut={38} isaret="nokta" genislik={780}
        ogeler={[
          { bas: K(1, "bleeding"), metin: "Bleeding or blood in stool", renk: RENK.mercan },
          { bas: K(1, "constant belly pain"), metin: "Constant belly pain", renk: RENK.mercan },
          { bas: K(1, "unable to pass gas"), metin: "Unable to pass gas", renk: RENK.mercan },
        ]} />
    </>
  );
};

export default S54;
