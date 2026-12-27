import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Süt, yoğurt, peynir: sağ boşlukta soru, örneklem ve sonuç
const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(1, "milk")} capa={[450, 420]} konum={[160, 300]} metin="MILK" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "yogurt")} capa={[760, 750]} konum={[870, 560]} metin="YOGURT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cheese")} capa={[205, 820]} konum={[170, 620]} metin="CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "milk")} bitis={gec} metin="MILK FOR" x={1420} y={420} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "bones")} bitis={gec} metin="YOUR BONES?" x={1420} y={570} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "7,195")} metin="7,195" x={1420} y={200} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "aged-care")} metin="AGED-CARE RESIDENTS" x={1420} y={320} boyut={30} hiza="orta" renk={RENK.lacivert}
        font="inter" aralik={4} />
      <Baslik t={t} bas={K(1, "fractures")} metin="FRACTURES" x={1420} y={490} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "by a third")} vurgu={s.meta.baslik?.vurgu ?? "–33%"} not={s.meta.baslik?.not} x={1420} y={590}
        genislik={520} boyut={150} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "trial")} metin={s.meta.etiket} />}
    </>
  );
};

export default S01;
