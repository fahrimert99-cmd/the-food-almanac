// Sahne 30 — dikkatli bir derleme: kanıt zayıf.
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const zayif = K(1, "weak");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "not every expert")} satirlar={["NOT ALL", "CONVINCED"]} x={1600} y={350} boyut={100} hiza="orta" bitis={K(1, "review") - 0.2} />
      <VurguRozet t={t} bas={K(1, "8 trials")} vurgu="8" not="trials: juice or capsules" x={1600} y={130} genislik={420} />
      <VurguRozet t={t} bas={K(1, "619")} vurgu="619" not="people" x={1600} y={350} genislik={420} />
      <BaslikBlok t={t} bas={zayif} satirlar={s.meta.baslik!.satirlar} x={1600} y={650} boyut={100} hiza="orta" renkler={[RENK.mercan, RENK.mercan]} />
      <Not t={t} bas={zayif + 0.5} metin={s.meta.baslik!.not!} x={1600} y={825} hiza="orta" boyut={32} genislik={600} />
      <Not t={t} bas={K(2, "no clear")} metin="Several: no clear difference" x={1600} y={890} hiza="orta" boyut={30} agirlik={800} genislik={600} />
    </>
  );
};

export default S30;
