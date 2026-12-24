// Sahne 47 — yer fıstığı alerjisi: kaçın, acil belirtiler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const tDokuz = K(0, "nine major"), tKac = K(1, "avoid it completely");
  const tSis = K(1, "swelling"), tNefes = K(1, "trouble breathing"), tAcil = K(1, "emergency care");
  const bit = K(1, "swelling") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        <Etiket t={t} bas={K(1, "peanut allergy")} capa={[500, 520]} konum={[860, 250]} metin="PEANUT BUTTER" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={c[0].bas + 0.1} satirlar={b.satirlar} x={1490} y={220} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={tDokuz} vurgu="1 OF 9" not="major food allergens" x={1490} y={330} genislik={480} boyut={120} bitis={bit} />
      <VurguRozet t={t} bas={tKac} vurgu="AVOID IT" not="completely, with a peanut allergy" x={1490} y={610} genislik={520} boyut={88}
        renk={RENK.mercan} bitis={bit} />
      <Liste t={t} x={1240} y={360} aralik={120} boyut={40} isaret="nokta" genislik={620} ogeler={[
        { bas: tSis, metin: "Swelling", renk: RENK.mercan },
        { bas: tNefes, metin: "Trouble breathing", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={tAcil} vurgu="EMERGENCY" not="care right away" x={1490} y={630} genislik={560} boyut={92} renk={RENK.mercan} />
    </>
  );
};

export default S47;
