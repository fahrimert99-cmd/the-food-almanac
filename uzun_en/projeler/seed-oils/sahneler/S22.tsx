// Sahne 22
import React from "react";
import { AdimAkisi, Baslik, BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis1 = c[1].bas - 0.2, bitis2 = c[2].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(2, "solid fat")} capa={[330, 790]} konum={[250, 570]} metin="SOLID FAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "liquid oil")} capa={[890, 290]} konum={[360, 250]} metin="LIQUID OIL" renk={RENK.yesil} />
      </Kamera>
      {/* 1. cümle: kısa denemeler, belirsiz sıralama */}
      <Baslik t={t} bas={K(0, "3 weeks") - 0.1} bitis={bitis1} metin="3 WEEKS" x={1500} y={370} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "3 weeks") + 0.2} bitis={bitis1} metin="the shortest of some trials" x={1500} y={460} hiza="orta" genislik={640} />
      <Baslik t={t} bas={K(0, "exact ranking")} bitis={bitis1} metin="EXACT RANKING:" x={1500} y={600} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "uncertain") - 0.1} bitis={bitis1} metin="UNCERTAIN" x={1500} y={692} boyut={84} hiza="orta" renk={RENK.mercan} />
      {/* 2. cümle: aspir ile ayçiçeği */}
      <Baslik t={t} bas={K(1, "don't fuss")} bitis={bitis2} metin="DON'T FUSS" x={1500} y={390} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "safflower")} bitis={bitis2} metin="SAFFLOWER" x={1500} y={530} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "versus")} bitis={bitis2} metin="VS" x={1500} y={610} boyut={44} hiza="orta" renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "sunflower")} bitis={bitis2} metin="SUNFLOWER" x={1500} y={690} boyut={72} hiza="orta" renk={RENK.lacivert} />
      {/* 3. cümle: asıl adım */}
      <Not t={t} bas={K(2, "bigger step") - 0.1} metin="THE BIGGER STEP" x={1500} y={260} hiza="orta" genislik={640} boyut={32} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(2, "solid")} satirlar={s.meta.baslik!.satirlar} x={1500} y={390} boyut={120} hiza="orta" />
      <AdimAkisi t={t} x={1500} y={680} boyut={30} numarali={false} adimlar={[
        { bas: K(2, "solid fat"), metin: "SOLID FAT", renk: RENK.altin },
        { bas: K(2, "liquid oil"), metin: "LIQUID OIL", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S22;
