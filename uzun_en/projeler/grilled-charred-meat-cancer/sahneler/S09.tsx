// Sahne 9 — PAH'ler: yağ damlar, duman geri taşır.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, KaynakEtiketi, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPoly = K(0, "polycyclic"), tFat = K(1, "Fat and juices"), tAlev = K(1, "coals"), tDuman = K(1, "smoke");
  const tGeri = K(1, "back onto");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={tFat} capa={[580, 850]} konum={[1310, 700]} metin="FAT + JUICES" renk={RENK.altin} />
        <Etiket t={t} bas={tAlev} capa={[880, 880]} konum={[1310, 860]} metin="COALS OR FLAME" renk={RENK.altin} />
        <Parcaciklar t={t} bas={tDuman} kaynak={[560, 780]} hedef={[560, 400]} adet={45} aralik={0.08} omur={1.8}
          kavis={-90} renk="#8C8A86" boyut={10} yayilma={500} hedefYayilma={380} tohum="d9" />
        <Etiket t={t} bas={tDuman} capa={[895, 245]} konum={[1310, 580]} metin="SMOKE RISES" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.15} satirlar={[s.meta.baslik!.satirlar[0]]} x={1500} y={200} boyut={130} hiza="orta" />
      <Not t={t} bas={tPoly} metin="polycyclic aromatic hydrocarbons" x={1500} y={280} boyut={32} hiza="orta" genislik={700} />
      <Baslik t={t} bas={tGeri} metin={s.meta.baslik!.satirlar[1]} x={1500} y={415} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S09;
