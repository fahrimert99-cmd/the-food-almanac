// Sahne 32 — doz: bir dilim değil, günde yarım su bardağı, iki porsiyon.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit = K(1, "It was") - 0.1, tNot = K(0, "not");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "several lemons")} capa={[470, 660]} konum={[320, 200]} metin="SEVERAL LEMONS" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tNot} bitis={bit} satirlar={["NOT A SLICE", "IN A GLASS"]} x={1500} y={430} boyut={104} hiza="orta" />
      <Ikon t={t} bas={tNot + 0.2} bitis={bit} ad="carpi" x={1500} y={260} boyut={120} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "about")} satirlar={s.meta.baslik?.satirlar ?? []} x={1500} y={190} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "half a cup")} vurgu={s.meta.baslik?.vurgu ?? ""} not={s.meta.baslik?.not} x={1500} y={290}
        boyut={150} genislik={520} />
      <AdimAkisi t={t} x={1500} y={640} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "two servings"), metin: "SERVING 1", renk: RENK.koyuYesil },
        { bas: K(1, "two servings") + 0.3, metin: "SERVING 2", renk: RENK.koyuYesil },
      ]} />
      <Not t={t} bas={K(1, "the juice of")} metin="the juice of several lemons" x={1500} y={710} hiza="orta" genislik={600} />
    </>
  );
};

export default S32;
