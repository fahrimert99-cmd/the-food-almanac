// Sahne 55 — kan şekeri, kabızlık; asıl işi koyu jel yapıyor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler, m = s.meta;
  const cik = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "thick gel")} capa={[625, 560]} konum={[960, 200]} metin="THICK GEL" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "may also")} bitis={cik} metin="It may also help:" x={1210} y={300} boyut={48} agirlik={800} />
      <Liste t={t} x={1210} y={420} aralik={150} boyut={38} genislik={660} isaret="onay" ogeler={[
        { bas: K(0, "blood sugar"), metin: "Blood sugar in type 2 diabetes", bitis: cik },
        { bas: K(0, "ease constipation"), metin: "Ease constipation", bitis: cik },
      ]} />
      <BaslikBlok t={t} bas={K(1, "thick")} satirlar={m.baslik!.satirlar} x={1540} y={340} boyut={96} hiza="orta" />
      <Not t={t} bas={K(1, "other fiber")} metin="Other fiber powders aren't automatically the same" x={1540} y={580} hiza="orta" genislik={620} boyut={40} />
    </>
  );
};

export default S55;
