// Sahne 53 — adım 4: istersen beklet (ek); temiz kase, sert meyveye karbonat, sonra durula.
import React from "react";
import {
  AdimAkisi, BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani,
} from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1790])}>
        <Etiket t={t} bas={K(2, "clean bowl")} renk={RENK.lacivert} capa={[250, 300]} konum={[600, 105]} metin="CLEAN BOWL" />
        <Etiket t={t} bas={K(2, "baking soda")} renk={RENK.lacivert} capa={[1170, 770]} konum={[1540, 850]} metin="BAKING SODA" />
        <Etiket t={t} bas={K(2, "firm fruit")} renk={RENK.lacivert} capa={[640, 700]} konum={[190, 860]} metin="FIRM FRUIT" />
      </Kamera>
      <KaynakEtiketi t={t} metin="STEP 4" />
      <BaslikBlok t={t} bas={K(1, "soak")} satirlar={s.meta.baslik!.satirlar} x={1860} y={300} boyut={92} hiza="sag" />
      <Not t={t} bas={K(1, "extra")} metin="Fine as an extra" x={1860} y={372} hiza="sag" boyut={40} agirlik={800} />
      <AdimAkisi t={t} x={1500} y={540} boyut={34} adimlar={[
        { bas: K(2, "try"), metin: "SOAK", renk: RENK.koyuYesil },
        { bas: K(2, "rinse afterward"), metin: "THEN RINSE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S53;
