// Sahne 32 — ilacı bırakma: görsel solda, sağda başlık ve iki uyarı.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(0, "gout medicine")} capa={[560, 430]} konum={[360, 150]} metin="GOUT MEDICINE" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.5))} taraf="sag" genislik={900} />
      <BaslikBlok t={t} bas={K(0, "Never stop")} satirlar={s.meta.baslik!.satirlar} x={1460} y={230} boyut={100} hiza="orta" />
      <Ikon t={t} bas={K(0, "drinking juice")} ad="carpi" x={1180} y={552} zemin={RENK.mercan} />
      <Not t={t} bas={K(0, "drinking juice")} metin="Don't swap it for juice" x={1250} y={530} boyut={40} agirlik={800} />
      <Ikon t={t} bas={K(1, "doing its job")} ad="onay" x={1180} y={742} />
      <Not t={t} bas={K(1, "Feeling fine")} metin="Feeling fine?" x={1250} y={690} boyut={40} agirlik={800} />
      <Not t={t} bas={K(1, "medicine is doing")} metin="The medicine may be working" x={1250} y={750} boyut={34} genislik={620} />
    </>
  );
};

export default S32;
