// Sahne 21 — göbek yağı: fark çok küçük, kilo verme aracı değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [90, 25, 1740], [130, 45, 1660])}>
        <Etiket t={t} bas={K(0, "slightly less")} capa={[730, 570]} konum={[420, 590]} metin="SLIGHTLY LESS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "belly fat")} satirlar={["BELLY", "FAT"]} x={330} y={220} boyut={130} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "tiny")} satirlar={["TINY", "DIFFERENCE"]} x={1580} y={230} boyut={104} hiza="orta" />
      <Ikon t={t} bas={K(1, "don't")} ad="carpi" x={1580} y={560} boyut={140} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "weight loss")} metin="Not a weight loss tool" x={1580} y={660} hiza="orta" boyut={40} agirlik={800}
        genislik={460} />
    </>
  );
};

export default S21;
