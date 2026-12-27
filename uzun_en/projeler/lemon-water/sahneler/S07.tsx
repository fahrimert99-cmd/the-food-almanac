// Sahne 7: karaciğer ve böbrekler gece gündüz çalışır, limon olsa da olmasa da.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Ikon, Kamera, Not, Parcaciklar, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tGun = K(2, "all day"), tGece = K(2, "all night"), tLim = K(2, "with or without");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        {/* görseldeki dikey kâğıt izi örtülür */}
        <div style={{ position: "absolute", left: 1100, top: 0, width: 820, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 70px, ${kagit(1)})` }} />
        <Parcaciklar t={t} bas={K(1, "filter waste")} kaynak={[800, 760]} hedef={[840, 990]} adet={28} kavis={0} yayilma={70}
          hedefYayilma={30} renk={RENK.altin} tohum="idrar" />
        <Etiket t={t} bas={K(1, "liver")} capa={[930, 300]} konum={[1230, 420]} metin="LIVER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "kidneys")} capa={[940, 750]} konum={[1210, 690]} metin="KIDNEYS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "urine")} capa={[830, 960]} konum={[1150, 900]} metin="URINE" renk={RENK.altin} />
        <Etiket t={t} bas={tLim} capa={[395, 880]} konum={[180, 700]} metin="LEMON" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "cleanup crew")} bitis={c[1].bas - 0.1} metin="CLEANUP CREW" x={1600} y={300} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={c[1].bas} satirlar={s.meta.baslik!.satirlar} x={1620} y={200} boyut={110} hiza="orta" />
      <Ikon t={t} bas={tGun} ad="saat" x={1620} y={520} boyut={140} zemin={RENK.koyuYesil} />
      <Baslik t={t} bas={tGun} metin="ALL DAY," x={1620} y={660} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tGece} metin="ALL NIGHT" x={1620} y={750} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={tLim} metin="With or without lemon" x={1620} y={820} hiza="orta" genislik={520} boyut={34} agirlik={800} />
    </>
  );
};

export default S07;
