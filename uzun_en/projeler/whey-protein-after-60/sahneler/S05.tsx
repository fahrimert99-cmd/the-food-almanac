import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(1, "cheese")} bitis={K(1, "curds") - 0.15} capa={[480, 560]} konum={[360, 230]} metin="CHEESE MAKING" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "curds")} capa={[450, 480]} konum={[360, 230]} metin="SOLID CURDS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "thin liquid")} capa={[980, 540]} konum={[1420, 520]} metin="LIQUID WHEY" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "dried")} capa={[1090, 860]} konum={[1510, 800]} metin="WHEY POWDER" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Whey")} satirlar={s.meta.baslik!.satirlar} x={1600} y={220} boyut={124} hiza="orta" />
      <Not t={t} bas={K(0, "proteins")} metin="one of the proteins in milk" x={1600} y={310} boyut={36} hiza="orta" genislik={600} />
    </>
  );
};

export default S05;
