// Sahne 56 — sonuç: keyfini çıkar, ama bazı durumlarda önce danış.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKontrol = K(1, "Check first");
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1810])}>
        <Etiket t={t} bas={K(0, "a cup") - 0.1} capa={[560, 545]} konum={[340, 380]} metin="WATERMELON" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "enjoy") - 0.1} satirlar={s.meta.baslik!.satirlar} x={1590} y={230} boyut={124} hiza="orta" />
      <Not t={t} bas={K(0, "refreshing")} metin="Refreshing" x={1535} y={480} boyut={44} hiza="orta" agirlik={800} />
      <Not t={t} bas={K(0, "light")} metin="· light" x={1730} y={480} boyut={44} hiza="orta" agirlik={800} />
      <Not t={t} bas={tKontrol} metin="CHECK FIRST IF:" x={1590} y={575} boyut={40} hiza="orta" agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1320} y={660} aralik={86} boyut={34} isaret="nokta" genislik={580} ogeler={[
        { bas: K(1, "kidney disease"), metin: "KIDNEY DISEASE", renk: RENK.altin },
        { bas: K(1, "fluid limit"), metin: "FLUID LIMIT", renk: RENK.altin },
        { bas: K(1, "blood pressure medicine"), metin: "BLOOD PRESSURE MEDICINE", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S56;
