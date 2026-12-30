import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "Still") - 0.2;
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1780])}>
        <Etiket renk={RENK.yesil} t={t} bas={K(2, "package")} metin="CHECK THE PACKAGE" capa={[420, 340]} konum={[640, 170]} />
      </Kamera>
      <Ikon t={t} bas={K(0, "did not find")} ad="soru" x={1430} y={270} boyut={150} zemin={RENK.altin} bitis={gecis} />
      <Not t={t} bas={K(0, "trial")} metin="NO TRIAL FOUND" x={1430} y={390} hiza="orta" genislik={800} boyut={52} agirlik={800} bitis={gecis} />
      <Not t={t} bas={K(0, "salted against")} metin="salted vs unsalted, for blood pressure" x={1430} y={475} hiza="orta" genislik={800} boyut={34} bitis={gecis} />
      <BaslikBlok t={t} bas={K(1, "unsalted")} satirlar={s.meta.baslik!.satirlar} x={1430} y={300} boyut={150} hiza="orta" />
      <Not t={t} bas={K(1, "sensible default")} metin="the sensible default" x={1430} y={555} hiza="orta" genislik={800} boyut={40} />
      <Not t={t} bas={K(2, "lightly salted")} metin="LIGHTLY SALTED" x={1430} y={700} hiza="orta" genislik={800} boyut={46} agirlik={800} renk={RENK.mercan} />
      <Not t={t} bas={K(2, "salt was added")} metin="still means salt was added" x={1430} y={768} hiza="orta" genislik={800} boyut={36} />
    </>
  );
};

export default S50;
