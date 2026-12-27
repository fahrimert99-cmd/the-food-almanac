// Sahne 7 — günlük sodyum: ortalama ve üst sınır
import React from "react";
import { Baslik, CubukGrafik, Etiket, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOrt = K(0, "3,400"), tSinir = K(1, "recommended limit"), tAlt = K(1, "2,300");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 30, 1780])}>
        {/* görselin sağdaki keskin kenarı kâğıda yumuşatılır */}
        <div style={{ position: "absolute", left: 860, top: 0, width: 1060, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 188px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "one teaspoon")} capa={[470, 750]} konum={[240, 560]} metin="≈ 1 TEASPOON SALT" renk={RENK.altin} boyut={28} />
      </Kamera>
      <Baslik t={t} bas={tOrt - 0.4} bitis={tSinir - 0.25} metin="AMERICANS, PER DAY" x={1500} y={220} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tSinir} metin={s.meta.baslik!.satirlar[0]} x={1500} y={220} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <CubukGrafik t={t} bas={tOrt} x={1180} y={500} w={640} h={320} maks={4600} birimEtiketi="milligrams of sodium a day" cubuklar={[
        { etiket: "AVERAGE", deger: 3400, metin: "≈ 3,400", renk: RENK.mercan, bas: tOrt },
        { etiket: "LIMIT", deger: 2300, metin: "< 2,300", renk: RENK.yesil, bas: tAlt },
      ]} />
      <Not t={t} bas={K(0, "Food and Drug")} metin="U.S. Food and Drug Administration" x={1500} y={900} genislik={700} hiza="orta" boyut={26} renk={RENK.gri} />
    </>
  );
};

export default S07;
