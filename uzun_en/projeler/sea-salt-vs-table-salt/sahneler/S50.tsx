// Sahne 50: 2. adım — iyot kontrolü.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIyot = K(2, "iodized salt");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "sea")} bitis={tIyot - 0.2} capa={[1430, 700]} konum={[1700, 450]} metin="SEA / KOSHER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "pink salt")} bitis={tIyot - 0.2} capa={[490, 700]} konum={[220, 450]} metin="PINK" renk={RENK.mercan} />
        <Etiket t={t} bas={tIyot} capa={[1130, 420]} konum={[1520, 310]} metin="IODIZED SALT" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={0.05} metin="STEP 2" x={70} y={180} boyut={34} renk={RENK.altin} font="inter" aralik={7} />
      <Baslik t={t} bas={K(1, "check")} metin="CHECK FOR" x={66} y={260} boyut={78} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "iodine")} metin="IODINE" x={66} y={355} boyut={96} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tIyot + 0.2} ad="onay" x={960} y={560} boyut={150} />
      {[{ b: K(2, "easy"), m: "EASY", y: 560 }, { b: K(2, "inexpensive"), m: "INEXPENSIVE", y: 640 }].map((o) => {
        const [, a] = pop(t, o.b, 0.4);
        return <div key={o.m} style={{ position: "absolute", left: 1750, top: o.y + 110, transform: "translateX(-50%)", opacity: a }}><Hap metin={o.m} renk={RENK.yesil} /></div>;
      })}
      <Baslik t={t} bas={K(2, "without using")} metin="SAME AMOUNT," x={70} y={460} boyut={38} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "any more")} metin="NO EXTRA" x={70} y={515} boyut={38} renk={RENK.koyuYesil} />
    </>
  );
};

export default S50;
