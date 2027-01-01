// Sahne 47 — kalsiyum kaynakları; peynir bu görselde yok, önceki sahneden kart olarak gelir.
import React from "react";
import { BaslikBlok, Etiket, GorselKart, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPeynir = K(3, "cheese");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1850])}>
        <Etiket t={t} bas={K(0, "nonfat milk")} capa={[450, 270]} konum={[180, 200]} metin="MILK OR SOY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "yogurt")} capa={[640, 750]} konum={[640, 920]} metin="6 OZ YOGURT" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "sardines")} capa={[900, 540]} konum={[980, 270]} metin="SARDINES WITH BONES" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "300")} satirlar={s.meta.baslik?.satirlar ?? []} x={1560} y={230} boyut={112} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "milligrams")} metin={s.meta.baslik?.not ?? ""} x={1560} y={315} hiza="orta" boyut={34} />
      <GorselKart t={t} bas={tPeynir} gorsel="tam/46" kirp={[420, 610, 920, 985]} x={1540} y={590} w={400} h={300} aci={2} etiket="1.5 OZ CHEESE" />
      <Not t={t} bas={K(3, "300")} metin="roughly 300 mg" x={1540} y={820} hiza="orta" boyut={40} agirlik={800} />
    </>
  );
};

export default S47;
