// Sahne 43 — yeterli sıvı olmadan boğulma riski; tozu kuru yutma.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "fluid")} metin="ENOUGH FLUID" capa={[1220, 460]} konum={[1620, 360]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "powder")} metin="DRY POWDER" capa={[700, 780]} konum={[300, 620]} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "swell")} bitis={K(2, "Never") - 0.2} satirlar={["CHOKING", "RISK"]} x={90} y={220} boyut={118}
        renkler={[RENK.mercan, RENK.mercan]} />
      <Not t={t} bas={K(1, "block")} bitis={K(2, "Never") - 0.2} metin="can swell and block the throat or food pipe" x={96} y={460}
        genislik={520} />
      <BaslikBlok t={t} bas={K(2, "Never")} satirlar={["NEVER", "SWALLOW DRY"]} x={90} y={220} boyut={104}
        renkler={[RENK.mercan, RENK.lacivert]} />
      <Ikon t={t} bas={K(2, "dry")} ad="carpi" x={470} y={780} zemin={RENK.mercan} boyut={104} />
      <Liste t={t} x={96} y={430} aralik={84} boyut={34} isaret="onay" genislik={640} ogeler={[
        { bas: K(3, "plenty"), metin: "Capsules: plenty of water" },
        { bas: K(3, "swallowed whole"), metin: "Swallow them whole" },
      ]} />
    </>
  );
};

export default S43;
