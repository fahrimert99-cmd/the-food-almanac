// Sahne 15 — Alcock 2019: ev, kafe, market et suyu ve 20 g takviye.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, Ikon, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEv = K(0, "homemade"), tKaf = K(0, "café"), tMar = K(0, "store-bought"), tDoz = K(0, "20 gram"), tAr = K(0, "used in research");
  const tTek = K(1, "repeat batches"), tAyni = K(1, "alike"), tYap = K(1, "they did");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={tEv} capa={[350, 620]} konum={[300, 390]} renk={RENK.altin} metin="HOMEMADE" />
        <Etiket t={t} bas={tKaf} capa={[1060, 700]} konum={[1010, 930]} renk={RENK.altin} metin="CAFÉ" />
        <Etiket t={t} bas={tMar} capa={[1450, 440]} konum={[1640, 180]} renk={RENK.altin} metin="STORE-BOUGHT" />
        <Etiket t={t} bas={tDoz} capa={[1330, 860]} konum={[1640, 930]} renk={RENK.altin} metin="20 g COLLAGEN" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={0.4} metin="THE COMPARISON" x={70} y={190} boyut={84} renk={RENK.lacivert} bitis={tTek - 0.3} />
      <Not t={t} bas={tAr} metin="Supplements: the kind used in research" x={74} y={250} boyut={32} agirlik={800} bitis={tTek - 0.3} />
      <Baslik t={t} bas={tTek - 0.1} metin="SAME RECIPE" x={70} y={190} boyut={84} renk={RENK.lacivert} />
      <Not t={t} bas={tAyni} metin="Repeat batches came out alike" x={74} y={250} boyut={34} agirlik={800} />
      <Ikon t={t} bas={tYap} ad="onay" x={680} y={270} />
    </>
  );
};

export default S15;
