// Sahne 11 — kavanozlar: "vazgeç" tavsiyesi, sonra lif bedeli.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const KAVANOZ = [[230, 520], [710, 500], [962, 520], [1630, 520]];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAma = c[2].bas - 0.3;
  const tVazgec = K(0, "give these foods up");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 14, 1860])}>
        {KAVANOZ.map(([x, y], i) => (
          <Ikon key={i} t={t} bas={tVazgec + i * 0.12} bitis={tAma} ad="carpi" x={x} y={y} boyut={130} zemin={RENK.mercan} />
        ))}
        <Etiket t={t} bas={K(2, "nuts")} capa={[500, 480]} konum={[430, 190]} metin="NUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "seeds")} capa={[975, 440]} konum={[960, 190]} metin="SEEDS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "popcorn")} capa={[1620, 440]} konum={[1550, 190]} metin="POPCORN" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tVazgec - 0.2} bitis={c[1].bas - 0.1} metin="GIVE THEM UP" x={960} y={128} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "cheap")} bitis={tAma} metin="A CHEAP PRECAUTION?" x={960} y={128} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "fiber")} vurgu="FIBER" x={1400} y={820} boyut={88} renk={RENK.koyuYesil} genislik={420} />
    </>
  );
};

export default S11;
