// Sahne 2 — "ama": avuçtaki badem ve yerine geçtiği şey.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "small handful")} capa={[640, 520]} konum={[300, 260]} metin="A SMALL HANDFUL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "what almonds replace")} capa={[1300, 500]} konum={[1580, 270]} metin="WHAT THEY REPLACE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "catch")} metin="THE CATCH" x={960} y={150} boyut={120} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(0, "less than")} metin="may be less than key trials used" x={960} y={222} hiza="orta" genislik={760} boyut={34} agirlik={800} />
    </>
  );
};

export default S02;
