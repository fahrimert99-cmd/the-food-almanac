// Sahne 44: asetaminofen küçük çalışması.
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(0, "acetaminophen")} capa={[750, 640]} konum={[330, 480]} metin="ACETAMINOPHEN" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "hibiscus drink")} capa={[1150, 450]} konum={[1600, 320]} metin="HIBISCUS DRINK" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Not t={t} bas={K(0, "Tylenol")} metin="The drug in Tylenol" x={330} y={340} hiza="orta" genislik={500} />
      <Not t={t} bas={K(1, "six healthy")} metin="6 HEALTHY MEN" x={1600} y={480} hiza="orta" genislik={500} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "about 12")} vurgu="≈ 12%" not="faster removal" x={1600} y={560} genislik={420} />
      <Baslik t={t} bas={K(2, "daily life")} metin="DAILY LIFE: UNCLEAR" x={430} y={200} boyut={76} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S44;
