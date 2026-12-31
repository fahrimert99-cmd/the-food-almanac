// Sahne 21 — safra döngüsü: karaciğer → bağırsak → geri dönüşüm.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1840])}>
        <Etiket t={t} bas={K(0, "liver")} capa={[300, 540]} konum={[150, 190]} metin="LIVER" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(1, "goes into")} kaynak={[520, 560]} hedef={[700, 900]} adet={22} yayilma={80} kavis={-20}
          hedefYayilma={90} boyut={8} tohum="s21a" />
        <Etiket t={t} bas={K(1, "small intestine")} capa={[800, 880]} konum={[1090, 900]} metin="SMALL INTESTINE" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "reclaimed")} kaynak={[1100, 790]} hedef={[380, 420]} adet={14} yayilma={50} kavis={-520}
          hedefYayilma={70} boyut={8} tohum="s21b" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "bile acids")} satirlar={s.meta.baslik!.satirlar} x={1520} y={240} boyut={92} hiza="orta" />
      <Liste t={t} x={1250} y={480} boyut={38} aralik={100} genislik={620} ogeler={[
        { bas: K(0, "out of"), metin: "Made from cholesterol", renk: RENK.altin },
        { bas: K(1, "digest fat"), metin: "Helps digest fat", renk: RENK.altin },
        { bas: K(1, "reclaimed"), metin: "Mostly reclaimed and reused", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S21;
