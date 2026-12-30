// Sahne 33: küflü olması beklenen peynirler (yazılar sağdaki boş alanda)
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 34, 1800])}>
        <Etiket t={t} bas={K(1, "blue cheese")} capa={[450, 450]} konum={[300, 200]} metin="BLUE CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Brie")} capa={[780, 450]} konum={[830, 270]} metin="BRIE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cheese")} satirlar={s.meta.baslik!.satirlar} x={1450} y={340} boyut={118} hiza="orta" />
      <Not t={t} bas={K(1, "part of the recipe")} bitis={K(2, "worry") - 0.2} metin="Part of the recipe" x={1450} y={590} boyut={44} hiza="orta" genislik={700} />
      <Not t={t} bas={K(2, "mold that doesn't belong")} metin="The worry: mold that doesn't belong" x={1460} y={590} boyut={40} agirlik={800}
        renk={RENK.mercan} hiza="orta" genislik={520} />
    </>
  );
};

export default S33;
