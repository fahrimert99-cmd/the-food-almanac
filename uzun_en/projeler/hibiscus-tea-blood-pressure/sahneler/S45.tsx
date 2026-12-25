// Sahne 45: önce klinisyene sor; bitki çaylarını söyle.
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        <Etiket t={t} bas={K(1, "herbal tea")} capa={[810, 340]} konum={[760, 130]} metin="HERBAL TEA" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "pregnant") - 0.4} metin="ASK FIRST" x={1560} y={220} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1280} y={340} aralik={100} boyut={38} genislik={660} isaret="nokta" ogeler={[
        { bas: K(0, "pregnant"), metin: "Pregnant", renk: RENK.altin },
        { bas: K(0, "breastfeeding"), metin: "Breastfeeding", renk: RENK.altin },
        { bas: K(0, "runs low"), metin: "Low blood pressure", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(0, "clinician")} metin="Talk with a clinician first" x={1560} y={650} hiza="orta" genislik={640} agirlik={800} />
      <Ikon t={t} bas={c[1].bas} ad="onay" x={1280} y={800} />
      <Not t={t} bas={K(1, "every herbal tea")} metin="Mention every herbal tea at medicine reviews" x={1350} y={752} genislik={520} boyut={34} />
    </>
  );
};

export default S45;
