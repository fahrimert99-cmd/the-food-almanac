// Sahne 38 — PERTH denemesi: üstte düzen, tezgâhtaki nesnelerde etiketler.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t1 = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "food")} capa={[760, 610]} konum={[770, 910]} metin="FOOD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "kitchenware")} capa={[1280, 560]} konum={[1590, 360]} metin="KITCHENWARE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "personal care")} capa={[1510, 690]} konum={[1520, 910]} metin="PERSONAL CARE" renk={RENK.lacivert} />
      </Kamera>
      <div style={{ opacity: sol(t, t1) }}>
        <AdimAkisi t={t} x={960} y={170} boyut={32} numarali={false} adimlar={[
          { bas: K(0, "randomly"), metin: "RANDOMLY ASSIGNED", renk: RENK.lacivert },
          { bas: K(0, "60"), metin: "60 HEALTHY ADULTS", renk: RENK.yesil },
          { bas: K(0, "one week"), metin: "1 WEEK", renk: RENK.altin },
        ]} />
      </div>
      <Baslik t={t} bas={K(1, "low plastic")} metin="LOW PLASTIC PLANS" x={960} y={140} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "reduce plastic")} metin="CHOSEN TO REDUCE PLASTIC CONTACT" x={960} y={225} boyut={28} hiza="orta"
        renk={RENK.lacivert} font="inter" aralik={3} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S38;
