import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Kimyasal testi ≠ parçacık sayımı
const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(2, "plastic particles")} capa={[900, 560]} konum={[1040, 170]} metin="PLASTIC PARTICLES" renk={RENK.mercan} />
      </Kamera>
      <div style={{ opacity: sol(t, son) }}>
        <Ikon t={t} bas={K(0, "real safeguard")} ad="onay" x={1540} y={380} boyut={180} />
        <Not t={t} bas={K(0, "real safeguard")} metin="A REAL SAFEGUARD" x={1540} y={510} boyut={50} agirlik={800} hiza="orta" genislik={700} />
        <Not t={t} bas={K(1, "what it describes")} metin="But what does it describe?" x={1540} y={600} boyut={36} hiza="orta" genislik={700} />
      </div>
      <BaslikBlok t={t} bas={K(2, "not a count")} satirlar={s.meta.baslik!.satirlar} x={1540} y={340} boyut={100} hiza="orta" />
      <Liste t={t} x={1240} y={580} boyut={36} isaret="onay" genislik={660} ogeler={[{ bas: K(2, "chemicals"), metin: "CHEMICALS INTO FOOD" }]} />
      <Liste t={t} x={1240} y={690} boyut={36} isaret="carpi" genislik={660} ogeler={[{ bas: K(2, "count of"), metin: "PARTICLE COUNT", renk: RENK.mercan }]} />
    </>
  );
};

export default S15;
