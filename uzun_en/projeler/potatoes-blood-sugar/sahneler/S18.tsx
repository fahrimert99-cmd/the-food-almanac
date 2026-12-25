// Sahne 18 — bir pürüz daha: restoran yağları değişti, trans yağlar büyük ölçüde kaldırıldı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, Ikon } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tArastir = c[2].bas;
  const bitir = tArastir - 0.25;
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 20, 1760])}>
        <Etiket t={t} bas={K(1, "oils")} metin="FRYING OIL" capa={[900, 710]} konum={[360, 350]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "fries")} metin="RESTAURANT FRIES" capa={[860, 260]} konum={[430, 200]} renk={RENK.koyuYesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={760} />
      <BaslikBlok t={t} bas={K(0, "another")} satirlar={["ANOTHER", "WRINKLE"]} x={1480} y={420} boyut={84} bitis={K(1, "trans fats") - 0.3} />
      <BaslikBlok t={t} bas={K(1, "trans fats")} satirlar={["TRANS FATS", "LARGELY", "REMOVED"]} x={1860} y={300} boyut={90} hiza="sag" bitis={bitir} />
      <Not t={t} bas={K(1, "since")} metin="Oils changed over those decades" x={1860} y={640} hiza="sag" genislik={420} boyut={34} bitis={bitir} />
      <Ikon t={t} bas={tArastir + 0.1} ad="soru" zemin={RENK.altin} x={1700} y={300} boyut={120} />
      <BaslikBlok t={t} bas={K(2, "more follow-up")} satirlar={["MORE", "FOLLOW-UP", "NEEDED"]} x={1860} y={440} boyut={90} hiza="sag" />
      <Not t={t} bas={K(2, "whether that")} metin="Does it change the picture?" x={1860} y={760} hiza="sag" genislik={460} boyut={34} />
    </>
  );
};

export default S18;
