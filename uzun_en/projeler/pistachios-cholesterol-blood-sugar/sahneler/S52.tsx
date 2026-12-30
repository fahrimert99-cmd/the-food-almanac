import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const fda = K(1, "The FDA") - 0.2;
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1780])}>
        <Etiket renk={RENK.yesil} t={t} bas={K(0, "kernels")} metin="PISTACHIOS" capa={[480, 440]} konum={[300, 260]} />
        <Etiket renk={RENK.yesil} t={t} bas={K(1, "heart disease")} metin="HEART" capa={[900, 640]} konum={[930, 390]} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Start")} satirlar={b.satirlar} x={1460} y={300} boyut={130} hiza="orta" bitis={fda} />
      <VurguRozet t={t} bas={K(0, "one ounce")} vurgu={b.vurgu!} not={b.not} x={1460} y={410} genislik={440} boyut={150} bitis={fda} />
      <Not t={t} bas={K(1, "FDA")} metin="FDA: evidence suggests," x={1180} y={180} boyut={40} agirlik={800} />
      <Not t={t} bas={K(1, "does not")} metin="but does not prove" x={1180} y={236} boyut={40} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1180} y={350} aralik={130} boyut={36} isaret="nokta" genislik={690} ogeler={[
        { bas: K(1, "1 and a half"), metin: "1½ oz of most nuts a day" },
        { bas: K(1, "diet low"), metin: "Diet low in saturated fat and cholesterol" },
        { bas: K(1, "may lower"), metin: "May lower heart disease risk" },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S52;
