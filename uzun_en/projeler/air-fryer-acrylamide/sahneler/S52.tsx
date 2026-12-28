// Sahne 52 — özet 3/4: insan çalışmalarında tutarlı bağlantı yok; bazı sorular açık.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [110, 40, 1800], [150, 62, 1730])}>
        <Etiket t={t} bas={K(0, "dietary acrylamide")} capa={[850, 560]} konum={[400, 250]} metin="DIETARY ACRYLAMIDE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="TAKEAWAY 3 OF 4" />
      <Not t={t} bas={K(0, "Human studies")} metin="HUMAN STUDIES" x={1860} y={170} boyut={34} agirlik={800} renk={RENK.altin} hiza="sag" />
      <BaslikBlok t={t} bas={K(0, "not found")} satirlar={["NO CONSISTENT", "LINK"]} x={1860} y={280} boyut={76} hiza="sag" />
      <Not t={t} bas={K(0, "cancer")} metin="with cancer" x={1860} y={405} boyut={34} hiza="sag" />
      <Ikon t={t} bas={K(0, "some questions")} ad="soru" x={1810} y={540} zemin={RENK.altin} />
      <Not t={t} bas={K(0, "some questions") + 0.1} metin="SOME QUESTIONS OPEN" x={1740} y={520} boyut={30} agirlik={800} hiza="sag" />
    </>
  );
};

export default S52;
