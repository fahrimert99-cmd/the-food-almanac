// Sahne 47 — denemedeki demleme tarifi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 30, 1800])}>
        <Etiket t={t} bas={K(2, "hibiscus tea")} bitis={K(3, "Steep")} capa={[470, 250]} konum={[830, 190]} metin="HIBISCUS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "hot water")} capa={[760, 650]} konum={[1010, 800]} metin="HOT WATER" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Copy")} satirlar={s.meta.baslik!.satirlar} x={1840} y={200} boyut={104} hiza="sag" />
      <Liste t={t} x={1200} y={320} aralik={88} boyut={36} isaret="nokta" genislik={680} ogeler={[
        { bas: K(2, "one hibiscus tea bag"), metin: "1 tea bag", renk: RENK.mercan },
        { bas: K(2, "1.25"), metin: "or about 1.25 g dried", renk: RENK.mercan },
        { bas: K(2, "8 ounces"), metin: "8 oz hot water", renk: RENK.altin },
      ]} />
      <VurguRozet t={t} bas={K(3, "6")} vurgu={s.meta.baslik!.vurgu!} not="STEEP" x={1430} y={600} genislik={420} />
      <VurguRozet t={t} bas={K(4, "three cups")} vurgu="3 CUPS" not="A DAY IN THE STUDY" x={1430} y={790} genislik={420} boyut={72} renk={RENK.koyuYesil} />
    </>
  );
};

export default S47;
