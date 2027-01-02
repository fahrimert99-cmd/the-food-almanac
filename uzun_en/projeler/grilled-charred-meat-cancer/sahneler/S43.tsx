import React from "react";
import { BaslikBlok, Etiket, Ikon, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBas = K(0, "head start"), tKisa = K(1, "short spin"), tAz = K(1, "less time"), tListe = K(2, "lists it");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1790])}>
        {/* cihazdaki sahte yazı yaması */}
        <div style={{ position: "absolute", left: 842, top: 649, width: 78, height: 32, borderRadius: 14, background: "#C8C4BC",
          transform: "rotate(-9deg)", boxShadow: "0 0 7px 5px #C8C4BC" }} />
        <Etiket t={t} bas={K(0, "microwave")} capa={[500, 530]} konum={[330, 110]} metin="HEAD START" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={tBas} satirlar={s.meta.baslik!.satirlar} x={1540} y={250} boyut={128} hiza="orta" />
      <Ikon t={t} bas={tKisa} ad="saat" x={1240} y={530} zemin={RENK.altin} />
      <Not t={t} bas={tKisa} metin="A SHORT SPIN FIRST" x={1310} y={508} boyut={34} agirlik={800} />
      <Not t={t} bas={tAz} metin="less time at high heat for these compounds to form" x={1310} y={560} genislik={520} boyut={32} />
      <Liste t={t} x={1320} y={750} isaret="onay" boyut={36} genislik={680} ogeler={[{ bas: tListe, metin: "A WAY TO CUT EXPOSURE" }]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(2, "National Cancer")} y={866} />
    </>
  );
};

export default S43;
