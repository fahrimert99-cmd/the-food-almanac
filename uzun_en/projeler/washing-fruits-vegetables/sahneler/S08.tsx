// Sahne 8 — pestisit kalıntısı: yüzeyde mi, içeride mi? Solda elma, sağda başlık.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(1, "chemicals")} bitis={K(2, "Some")} capa={[920, 380]} konum={[1230, 560]}
          metin="CROP CHEMICALS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "on the surface")} capa={[230, 560]} konum={[330, 910]} metin="ON THE SURFACE" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "into the plant")} capa={[690, 640]} konum={[1230, 720]} metin="INTO THE PLANT" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "Pesticide")} metin="PESTICIDE RESIDUES" x={1840} y={170} hiza="sag" boyut={34} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "different")} satirlar={s.meta.baslik!.satirlar} x={1840} y={290} boyut={112} hiza="sag" />
    </>
  );
};

export default S08;
