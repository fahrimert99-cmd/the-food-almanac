// Sahne 44 — kilo: sağda büyük %5 rozeti ve 200 lb örneği.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(0, "weight")} capa={[230, 560]} konum={[290, 190]} metin="EXTRA WEIGHT?" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "about")} metin={s.meta.baslik!.satirlar[0]} x={1440} y={200} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "5")} vurgu={s.meta.baslik!.vurgu!} x={1440} y={270} genislik={460} boyut={190} />
      <Not t={t} bas={K(0, "ease")} metin="Weight loss can ease knee pain" x={1440} y={550} hiza="orta" genislik={720} boyut={40} />
      <Not t={t} bas={K(1, "For someone")} metin="For example" x={1440} y={680} hiza="orta" genislik={600} boyut={32} renk={RENK.gri} />
      <AdimAkisi t={t} x={1440} y={780} boyut={44} numarali={false} adimlar={[
        { bas: K(1, "200"), metin: "200 LB", renk: RENK.lacivert },
        { bas: K(1, "10"), metin: "5% = 10 LB", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S44;
