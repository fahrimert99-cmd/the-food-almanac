// Sahne 46 — birinci adım: günlük kalsiyum miktarı (MedlinePlus).
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGec = K(3, "From") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1840])}>
        <Etiket t={t} bas={K(1, "calcium")} capa={[380, 420]} konum={[720, 300]} metin="CALCIUM" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "One")} metin="STEP 1" x={1500} y={150} boyut={32} renk={RENK.altin} hiza="orta" font="inter" aralik={8} />
      <Baslik t={t} bas={K(1, "Check")} metin="CALCIUM PER DAY" x={1500} y={245} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "1,200")} bitis={tGec} vurgu="1,200" not="mg a day, over age 70" x={1500} y={350} boyut={150} genislik={520} />
      <Not t={t} bas={tGec + 0.2} metin="AGES 51 TO 70" x={1500} y={355} hiza="orta" boyut={40} agirlik={800} />
      <VurguRozet t={t} bas={K(3, "1,200")} vurgu="1,200" not="mg for women" x={1330} y={430} genislik={320} />
      <VurguRozet t={t} bas={K(3, "1,000")} vurgu="1,000" not="mg for men" x={1670} y={430} genislik={320} renk={RENK.lacivert} />
    </>
  );
};

export default S46;
