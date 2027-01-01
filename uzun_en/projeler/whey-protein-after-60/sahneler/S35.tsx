// Sahne 35 — porsiyon başına gram; FDA günlük değeri 50 g.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1800])}>
        <Etiket t={t} bas={K(0, "scoops")} capa={[790, 905]} konum={[1130, 840]} metin="HOW MANY SCOOPS?" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={K(1, "read those")} capa={[640, 700]} konum={[250, 560]} metin="READ GRAMS" renk={RENK.yesil} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "grams of protein")} satirlar={s.meta.baslik!.satirlar} x={1360} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "50 grams")} vurgu="50 g" not="FDA daily value for protein" x={1360} y={430} genislik={500} />
      <Not t={t} bas={K(1, "many panels")} metin="Many panels list only grams" x={1360} y={680} hiza="orta" genislik={640} boyut={34} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S35;
