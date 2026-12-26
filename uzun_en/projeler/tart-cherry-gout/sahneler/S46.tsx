// Sahne 46: bütün vişne, lif ve bir porsiyon.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [100, 56, 1720])}>
        <Etiket t={t} bas={K(1, "Whole cherries")} capa={[730, 480]} konum={[340, 380]} metin="WHOLE CHERRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "fiber")} capa={[900, 570]} konum={[340, 580]} metin="WITH FIBER" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "practical tip")} metin="ONE TIP" x={70} y={180} boyut={96} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "633-person")} bitis={K(2, "Half a cup") - 0.25} vurgu="633" not="people: closer to what they ate" x={1610} y={250}
        genislik={440} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(2, "Half a cup")} vurgu="½ CUP" not="one serving in that study" x={1610} y={250} genislik={440} />
      <Not t={t} bas={K(2, "ten to twelve")} metin="ABOUT 10–12 CHERRIES" x={1610} y={490} hiza="orta" genislik={500} boyut={34} agirlik={800} />
    </>
  );
};

export default S46;
