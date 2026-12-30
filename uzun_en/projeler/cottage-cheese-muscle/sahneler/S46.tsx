// Sahne 46 — yeme fikirleri; liste sağdaki boş alanda.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOt = K(1, "Herbs") - 0.3, tYarim = K(2, "If a full") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "tomatoes")} bitis={tOt} capa={[420, 390]} konum={[250, 180]} metin="TOMATOES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "cucumber")} bitis={tOt} capa={[450, 540]} konum={[190, 910]} metin="CUCUMBER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "black pepper")} bitis={tOt} capa={[580, 615]} konum={[800, 920]} metin="BLACK PEPPER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "Herbs")} bitis={tYarim} capa={[730, 230]} konum={[330, 170]} metin="HERBS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "lemon")} bitis={tYarim} capa={[940, 350]} konum={[1120, 130]} metin="LEMON" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1240} y={240} boyut={92} />
      <Liste t={t} x={1250} y={460} aralik={92} boyut={38} genislik={620} isaret="nokta" ogeler={[
        { bas: K(0, "with fruit"), metin: "WITH FRUIT", bitis: tOt },
        { bas: K(0, "stir it"), metin: "IN SCRAMBLED EGGS", bitis: tOt },
        { bas: K(0, "top it"), metin: "SAVORY TOPPINGS", bitis: tOt },
      ]} />
      <Not t={t} bas={K(1, "without more salt")} bitis={tYarim} metin="More flavor, no extra salt" x={1250} y={480} genislik={600} boyut={40} agirlik={800} />
      <Not t={t} bas={K(2, "half cup")} metin="A half cup still counts toward your day" x={1250} y={480} genislik={560} boyut={46} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S46;
