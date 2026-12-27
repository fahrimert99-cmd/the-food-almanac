// Sahne 3 — videonun vaadi: akşam yemeğini ne zaman bitirmeli, atıştırma ne zaman akıllıca.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBitir = K(0, "finish dinner");
  const tAtis = K(0, "a snack");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [90, 40, 1740])}>
        <Etiket t={t} bas={K(0, "when to")} capa={[1330, 250]} konum={[950, 200]} metin="WHEN?" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={tBitir} capa={[940, 760]} konum={[420, 640]} metin="FINISH DINNER" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={tAtis} capa={[1475, 720]} konum={[1640, 540]} metin="SMART SNACK" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "you'll know")} metin="BY THE END" x={960} y={48} boyut={32} renk={RENK.altin} hiza="orta" font="inter" aralik={8} />
    </>
  );
};

export default S03;
