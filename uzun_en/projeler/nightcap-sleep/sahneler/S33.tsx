// Sahne 33 — tuvalet seferleri: Hollandalı erkeklerde idrar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tBath = K(0, "bathroom"), tMen = K(1, "healthy Dutch men"), tAge = K(1, "aged 60");
  const tWine = K(1, "wine"), tSpir = K(1, "spirits"), tMore = K(1, "somewhat more"), tFour = K(1, "first four hours"), tFree = K(1, "alcohol-free");
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={tWine} capa={[690, 500]} konum={[660, 190]} renk={RENK.altin} metin="WINE" />
        <Etiket t={t} bas={tSpir} capa={[900, 760]} konum={[950, 170]} renk={RENK.altin} metin="SPIRITS" />
      </Kamera>
      <KaynakEtiketi t={t} bas={c[1].bas} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={tBath} bitis={tMore - 0.1} satirlar={["BATHROOM", "TRIPS"]} x={70} y={330} boyut={96} />
      <Not t={t} bas={tMen} bitis={tMore - 0.1} metin="Healthy Dutch men" x={74} y={530} boyut={40} agirlik={800} />
      <Not t={t} bas={tAge} bitis={tMore - 0.1} metin="aged 60 to 75" x={74} y={590} boyut={40} />
      <VurguRozet t={t} bas={tMore} vurgu="MORE URINE" not="somewhat more than alcohol-free drinks" x={270} y={300} genislik={440} boyut={72} renk={RENK.altin} />
      <Not t={t} bas={tFour} metin="In the first 4 hours" x={270} y={540} boyut={38} hiza="orta" agirlik={800} genislik={440} />
      <Not t={t} bas={tFree} metin="vs ALCOHOL-FREE" x={270} y={610} boyut={34} hiza="orta" agirlik={800} genislik={440} renk={RENK.koyuYesil} />
    </>
  );
};

export default S33;
