// Sahne 24 — kuru tohum uyarısının habercisi, sonra kan şekerine geçiş.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.3;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [100, 40, 1720])}>
        <Etiket t={t} bas={K(0, "dry seeds")} bitis={cikis} capa={[940, 270]} konum={[520, 200]} metin="DRY SEEDS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "practical part")} bitis={cikis} metin="LATER: PRACTICAL PART" x={80} y={420} boyut={30} renk={RENK.altin} font="inter" aralik={3} />
      <Baslik t={t} bas={K(0, "one mistake")} bitis={cikis} metin="ONE MISTAKE" x={76} y={520} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "with dry")} bitis={cikis} metin="WITH DRY SEEDS" x={76} y={636} boyut={84} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(0, "deserves")} bitis={cikis} ad="uyari" x={130} y={790} boyut={104} zemin={RENK.altin} />
      <>
        <Baslik t={t} bas={K(1, "First")} metin="FIRST:" x={1500} y={460} boyut={84} hiza="orta" renk={RENK.altin} />
        <Baslik t={t} bas={K(1, "blood")} metin="BLOOD SUGAR" x={1500} y={580} boyut={112} hiza="orta" renk={RENK.lacivert} />
      </>
    </>
  );
};

export default S24;
