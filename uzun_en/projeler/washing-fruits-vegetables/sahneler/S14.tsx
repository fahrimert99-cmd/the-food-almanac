// Sahne 14 — sert ürünleri fırçalamak.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSert = K(0, "firm items"), tKavun = K(0, "melons"), tSalatalik = K(0, "cucumbers"), tFirca = K(0, "clean vegetable brush");
  const tYuzey = K(1, "thicker"), tSurt = K(1, "some friction"), tEzil = K(1, "without bruising");
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [70, 20, 1790])}>
        <Etiket t={t} bas={tKavun} metin="MELONS" capa={[640, 600]} konum={[230, 560]} renk={RENK.altin} />
        <Etiket t={t} bas={tSalatalik} metin="CUCUMBERS" capa={[1210, 730]} konum={[1660, 800]} renk={RENK.yesil} />
        <Etiket t={t} bas={tFirca} metin="CLEAN BRUSH" capa={[1310, 250]} konum={[1660, 390]} renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={tSert} metin="FIRM ITEMS" x={80} y={180} boyut={110} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "scrub")} metin="SCRUB" x={80} y={305} boyut={110} renk={RENK.koyuYesil} />
      <Not t={t} bas={tYuzey} metin="Thicker or firmer surfaces" x={86} y={780} boyut={34} genislik={360} />
      <Not t={t} bas={tSurt} metin="take some friction" x={1840} y={170} boyut={36} hiza="sag" agirlik={800} />
      <Not t={t} bas={tEzil} metin="without bruising" x={1840} y={222} boyut={36} hiza="sag" agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S14;
