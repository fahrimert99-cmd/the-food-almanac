// Sahne 19 — 2006 deneyi: Listeria'nın zararsız akrabası dört üründe, ev yöntemleri denendi.
import React from "react";
import { Baslik, Etiket, GorselKart, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYontem = K(0, "then tried");
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        <Etiket t={t} bas={K(0, "lettuce")} capa={[390, 610]} konum={[300, 420]} metin="LETTUCE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "broccoli")} capa={[810, 600]} konum={[740, 410]} metin="BROCCOLI" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "tomatoes")} capa={[1150, 660]} konum={[1180, 500]} metin="TOMATOES" renk={RENK.mercan} />
      </Kamera>
      {/* görselde elma yok: küçük kartla tamamlanır */}
      <GorselKart t={t} bas={K(0, "apples")} gorsel="tam/16" kirp={[656, 356, 880, 524]} x={1000} y={280} w={200} h={150}
        aci={-3} etiket="APPLES" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "harmless")} bitis={tYontem - 0.2} metin="A HARMLESS COUSIN" x={70} y={170} boyut={72} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "Listeria")} bitis={tYontem - 0.2} metin="of Listeria, added to the produce" x={74} y={222} boyut={32} />
      <Baslik t={t} bas={tYontem} metin="THEN: KITCHEN METHODS" x={70} y={170} boyut={72} renk={RENK.koyuYesil} />
    </>
  );
};

export default S19;
