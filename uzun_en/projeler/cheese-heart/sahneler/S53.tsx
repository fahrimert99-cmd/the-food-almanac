import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Lifle eşleştir: yiyecekler tek tek etiketlenir
const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(1, "You get") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        <Etiket t={t} bas={K(0, "apple slices")} capa={[470, 440]} konum={[230, 230]} metin="APPLE SLICES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "vegetables")} capa={[560, 690]} konum={[260, 830]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "whole grain")} capa={[1430, 640]} konum={[1640, 850]} metin="WHOLE GRAIN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "small piece")} capa={[960, 510]} konum={[420, 130]} metin="SMALL PIECE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fiber")} bitis={degis} metin="ADD FIBER" x={1860} y={185} boyut={90} hiza="sag" renk={RENK.koyuYesil} />
      <Liste t={t} x={1450} y={270} boyut={32} isaret="carpi" genislik={430} ogeler={[
        { bas: K(0, "salty cured"), metin: "Salty cured meats", renk: RENK.mercan, bitis: degis },
      ]} />
      <Baslik t={t} bas={K(1, "crunch")} metin="CRUNCH" x={1860} y={175} boyut={88} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "volume")} metin="+ VOLUME" x={1860} y={280} boyut={88} hiza="sag" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "feels like")} metin="FEELS LIKE MORE" x={1870} y={385} boyut={52} hiza="sag" renk={RENK.lacivert} />
    </>
  );
};
export default S53;
