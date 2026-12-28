// Sahne 38 — ilacın yerini tutmaz.
import React from "react";
import { BaslikBlok, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, Not } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])} />
      <Panel a={eout(ilerle(t, 0.1, 0.5))} genislik={1100} opak={0.98} />
      <BaslikBlok t={t} bas={K(0, "not been")} satirlar={s.meta.baslik!.satirlar} x={1430} y={210} boyut={102} hiza="orta" />
      <Not t={t} bas={K(0, "replace")} metin="Not shown to replace blood pressure medicine" x={1430} y={390} hiza="orta" genislik={820} boyut={32} />
      <Liste t={t} x={1040} y={530} aralik={118} boyut={36} isaret="onay" genislik={840} ogeler={[
        { bas: K(1, "keep taking"), metin: "Keep taking your prescription" },
        { bas: K(1, "exactly"), metin: "Exactly as directed" },
        { bas: K(2, "together"), metin: "Decide changes with your doctor", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S38;
