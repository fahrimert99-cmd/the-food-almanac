// Sahne 39 — PERTH sonucu: sağda büyük rozet ve iki kısa madde.
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1810])} />
      <Not t={t} bas={K(0, "Compared")} metin="Compared with no change" x={1460} y={130} hiza="orta" boyut={36} genislik={640} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "low plastic")} satirlar={b?.satirlar ?? []} x={1460} y={250} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "60 percent")} vurgu={b?.vurgu ?? ""} not={b?.not} x={1460} y={340} genislik={640} boyut={150} />
      <Liste t={t} x={1160} y={640} boyut={34} aralik={96} genislik={700} isaret="nokta" ogeler={[
        { bas: K(0, "two phthalate"), metin: "Two phthalate markers fell too", renk: RENK.koyuYesil },
        { bas: K(0, "not every"), metin: "Not every chemical went down", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S39;
