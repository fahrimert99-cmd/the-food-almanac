// Sahne 32 — FDA 2005: likopen iddiası reddedildi.
import React from "react";
import { AdimAkisi, Baslik, BaslikBlok, Etiket, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRet = K(1, "turned down");
  const tAg = K(2, "weighs");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [40, 36, 1760], [80, 58, 1690])}>
        <Etiket t={t} bas={K(1, "lycopene")} capa={[612, 668]} konum={[640, 420]} metin="LYCOPENE" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "2005")} metin="2005" x={1590} y={190} boyut={150} renk={RENK.altin} hiza="orta" />
      <Not t={t} bas={K(0, "Food and Drug")} metin="FDA REVIEW" x={1590} y={282} boyut={36} agirlik={800} hiza="orta" />
      <Not t={t} bas={K(0, "cancer claims")} metin="cancer claims on labels" genislik={560} x={1590} y={340} boyut={32} hiza="orta" />
      <BaslikBlok t={t} bas={tRet} satirlar={s.meta.baslik!.satirlar} x={1590} y={480} boyut={76} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Ikon t={t} bas={tRet + 0.45} ad="carpi" x={1590} y={680} zemin={RENK.mercan} />
      <Not t={t} bas={tAg} metin="How strong is the science?" genislik={600} x={1590} y={765} boyut={32} agirlik={800} hiza="orta" />
      <AdimAkisi t={t} x={1590} y={865} boyut={26} numarali={false} adimlar={[
        { bas: K(2, "science"), metin: "SCIENCE", renk: RENK.altin },
        { bas: K(2, "label"), metin: "LABEL CLAIM", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S32;
