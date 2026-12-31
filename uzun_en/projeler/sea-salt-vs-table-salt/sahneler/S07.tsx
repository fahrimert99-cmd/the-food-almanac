import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Terazi solda, sağda iki eşit %40 rozeti
const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "table salt")} capa={[330, 560]} konum={[280, 840]} metin="TABLE SALT" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "Kosher")} capa={[930, 570]} konum={[1020, 840]} metin="KOSHER & SEA SALT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "American Heart") + 0.2} satirlar={s.meta.baslik!.satirlar} x={1530} y={230} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "40")} vurgu="≈40%" not="table salt: share that is sodium" x={1530} y={440} boyut={104} genislik={520} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "40")} vurgu="≈40%" not="kosher and most sea salts" x={1530} y={680} boyut={104} genislik={520} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(0, "American Heart")} metin={s.meta.etiket} />}
    </>
  );
};

export default S07;
