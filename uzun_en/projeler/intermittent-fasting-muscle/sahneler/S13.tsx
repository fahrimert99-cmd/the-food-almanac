// Sahne 13 — iskelet kası belirgin değişmedi.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "skeletal muscle")} capa={[285, 520]} konum={[340, 170]} metin="SKELETAL MUSCLE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "encouraging")} metin="THE ENCOURAGING PART" x={1500} y={260} boyut={36} renk={RENK.altin} hiza="orta" font="inter" aralik={4} />
      <Baslik t={t} bas={K(1, "did not")} metin="MUSCLE HELD" x={1500} y={390} boyut={124} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "significantly")} metin="No significant change" x={1500} y={500} hiza="orta" genislik={700} boyut={42} agirlik={800} />
      <Ikon t={t} bas={K(1, "significantly") + 0.3} ad="onay" x={1500} y={650} boyut={130} />
      <Not t={t} bas={K(1, "six weeks")} metin="over the six weeks" x={1500} y={750} hiza="orta" genislik={600} boyut={34} />
    </>
  );
};

export default S13;
