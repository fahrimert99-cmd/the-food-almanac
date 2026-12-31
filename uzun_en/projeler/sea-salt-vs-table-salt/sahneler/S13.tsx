// Sahne 13 — tarif defteri sayfalarında: miligramı say.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
      <BaslikBlok t={t} bas={K(0, "recipe swap")} satirlar={["RECIPE", "SWAP"]} x={340} y={260} boyut={96} />
      <Not t={t} bas={K(0, "shift your sodium")} metin="can shift sodium a little" x={340} y={440} boyut={34} />
      <Not t={t} bas={K(0, "up or down")} metin="↑ up  or  down ↓" x={340} y={500} boyut={46} agirlik={800} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "not turn")} ad="carpi" x={385} y={680} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "health food") - 0.2} satirlar={["NOT A", "HEALTH FOOD"]} x={460} y={650} boyut={56}
        renkler={[RENK.mercan, RENK.mercan]} />
      <Not t={t} bas={K(2, "sodium limit")} metin="ON A SODIUM LIMIT?" x={1060} y={540} boyut={40} agirlik={800} />
      <Liste t={t} x={1060} y={640} aralik={110} boyut={38} isaret="onay" genislik={580} ogeler={[
        { bas: K(2, "count the milligrams"), metin: "COUNT MILLIGRAMS" },
      ]} />
      <Liste t={t} x={1060} y={750} boyut={38} isaret="carpi" genislik={580} ogeler={[
        { bas: K(2, "not the spoonfuls"), metin: "NOT SPOONFULS", renk: RENK.mercan },
      ]} />
    </Kamera>
  );
};

export default S13;
