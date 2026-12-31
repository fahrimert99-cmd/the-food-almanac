// Sahne 28 — pişirme suyundaki arsenik pirince geçer; özel kuyu suyunu test ettirin.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 40, 1830], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "cooking water")} capa={[440, 540]} konum={[220, 260]} metin="COOKING WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "rice ended")} capa={[770, 580]} konum={[900, 350]} metin="RICE" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "follow-up")} metin="FROM THE SAME FOLLOW-UP" x={1100} y={150} boyut={30} agirlik={800} renk={RENK.altin} />
      <AdimAkisi t={t} x={1440} y={280} boyut={28} numarali={false}
        adimlar={[{ bas: K(1, "carried arsenic"), metin: "ARSENIC IN WATER", renk: RENK.mercan }, { bas: K(1, "with more"), metin: "MORE IN RICE", renk: RENK.mercan }]} />
      <BaslikBlok t={t} bas={K(2, "private well")} satirlar={s.meta.baslik!.satirlar} x={1100} y={500} boyut={116} />
      <Ikon t={t} bas={K(2, "tested")} ad="onay" x={1150} y={770} boyut={100} />
      <Not t={t} bas={K(2, "tested")} metin="Have the water tested" x={1230} y={745} boyut={40} agirlik={800} />
    </>
  );
};

export default S28;
