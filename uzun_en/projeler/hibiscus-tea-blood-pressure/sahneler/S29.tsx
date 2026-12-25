// Sahne 29 — ürünler, dozlar ve süreler farklı.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = K(2, "That mix");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [20, 60, 1880], [70, 100, 1780])}>
        {/* poşet etiketindeki bozuk harfler */}
        <div style={{ position: "absolute", left: 1186, top: 648, width: 50, height: 52, borderRadius: 8, background: "#E6D9B8",
          transform: "rotate(-18deg)" }} />
        <Etiket t={t} bas={K(1, "capsule")} capa={[415, 560]} konum={[415, 320]} metin="TINY CAPSULE AMOUNTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "several grams")} capa={[815, 450]} konum={[860, 320]} metin="SEVERAL GRAMS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Products")} bitis={tSon} metin="PRODUCTS DIFFERED" x={960} y={140} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "one best dose")} metin="NO CLEAR BEST DOSE OR LENGTH" x={960} y={140} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <AdimAkisi t={t} x={960} y={905} boyut={32} numarali={false} adimlar={[
        { bas: K(1, "two weeks"), metin: "ABOUT 2 WEEKS", renk: RENK.yesil },
        { bas: K(1, "three months"), metin: "3 MONTHS", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S29;
