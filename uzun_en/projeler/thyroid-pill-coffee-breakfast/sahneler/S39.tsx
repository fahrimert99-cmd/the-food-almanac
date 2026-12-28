// Sahne 39 — küçük çalışmalar: sağda üç sınırlılık maddesi.
import React from "react";
import { BaslikBlok, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 40, 1800])} />
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={780} />
      <BaslikBlok t={t} bas={K(0, "studies")} satirlar={s.meta.baslik!.satirlar} x={1540} y={220} boyut={116} hiza="orta" />
      <Liste t={t} x={1315} y={480} aralik={108} boyut={36} isaret="nokta" genislik={580} ogeler={[
        { bas: K(0, "handful"), metin: "A handful of people", renk: RENK.altin },
        { bas: K(1, "not blinded"), metin: "Some not blinded", renk: RENK.altin },
        { bas: K(1, "no comparison"), metin: "Or no comparison group", renk: RENK.altin },
        { bas: K(2, "adults over 60"), metin: "Most not focused on 60+", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S39;
