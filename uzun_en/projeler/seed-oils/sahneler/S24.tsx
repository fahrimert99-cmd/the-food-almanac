// Sahne 24
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, sol, eout, ilerle } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15, b2 = c[2].bas - 0.15;
  const satir = (bas: number, metin: string, y: number) => {
    const a = eout(ilerle(t, bas, 0.45)) * sol(t, b2);
    return (
      <>
        <div style={{ position: "absolute", left: 1180, top: y - 55, width: 660, height: 110, opacity: a, borderRadius: 24,
          background: "#FCF8EC", border: `3px solid ${RENK.yesil}`, transform: `translateX(${(1 - a) * 30}px)` }} />
        <Ikon t={t} bas={bas + 0.15} bitis={b2} ad="onay" x={1250} y={y} boyut={72} />
        <Not t={t} bas={bas} bitis={b2} metin={metin} x={1310} y={y - 22} boyut={32} agirlik={800} />
      </>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(1, "polyunsaturated")} bitis={b2} capa={[800, 560]} konum={[1010, 190]} metin="OILS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "carbohydrates")} bitis={b2} capa={[330, 580]} konum={[250, 290]} metin="CARBOHYDRATES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={0.3} metin="EVENTS DOWN" x={1510} y={190} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "deaths") - 0.1} metin="DEATHS UNCLEAR" x={1510} y={302} boyut={96} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(0, "little")} bitis={b1} metin="little or no difference in deaths" x={1510} y={430} hiza="orta" genislik={680} boyut={38} />
      <Not t={t} bas={K(1, "Replacing")} bitis={b2} metin="REPLACING SATURATED FAT WITH" x={1510} y={420} hiza="orta" genislik={680} boyut={30}
        renk={RENK.altin} agirlik={800} />
      {satir(K(1, "polyunsaturated"), "POLYUNSATURATED OILS", 545)}
      {satir(K(1, "carbohydrates"), "CARBOHYDRATES", 685)}
      <Baslik t={t} bas={K(2, "real enough") - 0.1} metin="REAL BENEFIT," x={1510} y={550} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "not magic")} metin="NOT MAGIC" x={1510} y={672} boyut={100} hiza="orta" renk={RENK.altin} />
    </>
  );
};

export default S24;
