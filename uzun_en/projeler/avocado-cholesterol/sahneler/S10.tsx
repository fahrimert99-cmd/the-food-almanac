// Sahne 10 — doymuş yağ: tahtadaki besinler + sağda liste ve LDL oku.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [20, 60, 1750])}>
        <Etiket t={t} bas={K(1, "fatty meats")} capa={[780, 470]} konum={[840, 210]} metin="FATTY MEATS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "cheese")} capa={[440, 400]} konum={[270, 230]} metin="CHEESE" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "type of fat")} metin="THE TYPE OF FAT MATTERS" x={1180} y={150} boyut={32} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "Saturated fat")} satirlar={s.meta.baslik!.satirlar} x={1176} y={270} boyut={116} />
      <Liste t={t} x={1180} y={480} boyut={38} aralik={78} isaret="nokta" genislik={640} ogeler={[
        { bas: K(1, "butter"), metin: "Butter", renk: RENK.mercan },
        { bas: K(1, "fatty meats"), metin: "Fatty meats", renk: RENK.mercan },
        { bas: K(1, "cheese"), metin: "Cheese", renk: RENK.mercan },
      ]} />
      <VurguRozet t={t} bas={K(1, "push")} vurgu="LDL ↑" not={s.meta.baslik!.not} x={1420} y={730} renk={RENK.mercan} genislik={460} boyut={96} />
    </>
  );
};

export default S10;
