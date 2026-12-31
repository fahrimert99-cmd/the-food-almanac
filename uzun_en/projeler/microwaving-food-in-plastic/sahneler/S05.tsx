// Sahne 5 — test edilen üç kap: iki polipropilen, bir polietilen poşet.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, eout, ilerle } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOnay = K(1, "approved");
  const a = eout(ilerle(t, tOnay, 0.5));
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "two baby")} capa={[473, 450]} konum={[500, 280]} metin="BABY FOOD TUB" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "containers")} capa={[947, 450]} konum={[960, 280]} metin="BABY FOOD TUB" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "polypropylene")} capa={[560, 690]} konum={[600, 890]} metin="POLYPROPYLENE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "reusable pouch")} capa={[1500, 360]} konum={[1590, 180]} metin="REUSABLE POUCH" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "polyethylene")} capa={[1430, 700]} konum={[1500, 890]} metin="POLYETHYLENE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "University")} bitis={tOnay - 0.2} metin="UNIVERSITY OF NEBRASKA" x={800} y={150} boyut={60} hiza="orta" renk={RENK.lacivert} />
      <Ikon t={t} bas={tOnay} ad="onay" x={430} y={150} boyut={96} />
      <div style={{ opacity: a }}>
        <Baslik t={t} bas={tOnay} metin="APPROVED FOR FOOD USE" x={510} y={150} boyut={60} renk={RENK.koyuYesil} />
      </div>
    </>
  );
};

export default S05;
