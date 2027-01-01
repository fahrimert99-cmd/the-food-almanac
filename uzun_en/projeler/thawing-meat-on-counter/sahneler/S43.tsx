// Sahne 43
import React from "react";
import { Baslik, BaslikBlok, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tD = K(1, "Don't"), tP = K(2, "Partial");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [20, 0, 1890], [80, 20, 1780])} />
      <BaslikBlok t={t} bas={K(0, "cook it")} bitis={tD - 0.2} satirlar={b.satirlar} x={1420} y={190} boyut={92} />
      <Liste t={t} x={1500} y={440} aralik={96} boyut={38} genislik={380} isaret="onay" ogeler={[
        { bas: K(0, "microwave"), metin: "Microwave", bitis: tD - 0.2 },
        { bas: K(0, "oven"), metin: "Oven", bitis: tD - 0.2 },
        { bas: K(0, "a pan"), metin: "Pan", bitis: tD - 0.2 },
        { bas: K(0, "grill"), metin: "Grill", bitis: tD - 0.2 },
      ]} />
      <Ikon t={t} bas={tD} ad="carpi" x={1640} y={170} boyut={130} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "half cooked")} metin="NO HALF-COOKING" x={1640} y={310} boyut={60} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(1, "for later")} bitis={tP - 0.2} metin="for later" x={1640} y={360} hiza="orta" boyut={40} />
      <Baslik t={t} bas={tP} metin="PARTIAL COOKING" x={1640} y={480} boyut={56} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(2, "does not destroy")} metin="does not destroy bacteria" x={1640} y={525} hiza="orta" boyut={32} genislik={500} />
      <Baslik t={t} bas={K(2, "warmth")} metin="WARMTH" x={1640} y={680} boyut={100} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(2, "may help")} metin="may help them grow" x={1640} y={750} hiza="orta" boyut={36} genislik={480} agirlik={800} />
    </>
  );
};

export default S43;
