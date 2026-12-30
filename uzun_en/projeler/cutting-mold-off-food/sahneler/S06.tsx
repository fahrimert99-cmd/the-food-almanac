// Sahne 6: üç katman; kökçükler, saplar, sporlar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kam = kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1800]);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kam}>
        {/* sağdaki kâğıt tonu eki yumuşatılır */}
        <div style={{ position: "absolute", left: 880, top: 0, width: 1040, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 10%, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "threads")} capa={[640, 820]} konum={[1200, 830]} metin="THREADS" renk={RENK.altin} boyut={36} />
        <Etiket t={t} bas={K(1, "stalks")} capa={[650, 340]} konum={[1200, 470]} metin="STALKS" renk={RENK.yesil} boyut={36} />
        <Etiket t={t} bas={K(1, "spores")} capa={[740, 85]} konum={[1140, 140]} metin="SPORES" renk={RENK.lacivert} boyut={36} />
        <Parcaciklar t={t} bas={K(0, "reach into")} kaynak={[530, 630]} hedef={[530, 930]} kavis={0} yayilma={160} hedefYayilma={260} adet={40} tohum="ip" />
        <Parcaciklar t={t} bas={K(1, "color")} kaynak={[740, 90]} hedef={[950, 260]} kavis={-90} yayilma={60} adet={14} tohum="sp" />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1860} y={230} boyut={118} hiza="sag" />
      <Not t={t} bas={K(0, "tiny roots")} metin="a bit like tiny roots, into the food" x={1860} y={610} hiza="sag" boyut={34} genislik={640} />
    </>
  );
};

export default S06;
