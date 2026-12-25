// Sahne 1 — kızartma mı fırın mı: kanca, üç ABD çalışması, +%20.
import React from "react";
import { Etiket, KaynakEtiketi, Kamera, BaslikBlok, Baslik, Not, VurguRozet, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tStudy = K(1, "three US studies");
  const tFries = K(1, "French fries");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 35, 1800])}>
        <Etiket t={t} bas={K(0, "potatoes")} bitis={tFries - 0.15} capa={[470, 800]} konum={[960, 900]} metin="POTATOES" renk={RENK.altin} />
        <Etiket t={t} bas={tFries} capa={[770, 300]} konum={[330, 250]} metin="FRENCH FRIES" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cooking matters")} bitis={tStudy - 0.2} satirlar={["COOKING", "MATTERS"]} x={1500} y={420} boyut={120} hiza="orta" />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={tStudy} />}
      <Baslik t={t} bas={tStudy} bitis={tFries - 0.2} metin="3 US STUDIES" x={1500} y={430} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "every three weekly")} bitis={tFries - 0.2} metin="every 3 weekly servings" x={1500} y={530} hiza="orta" boyut={42} genislik={700} />
      <Baslik t={t} bas={tFries} metin={m.baslik!.satirlar[0]} x={1500} y={320} boyut={116} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "20 percent")} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1500} y={430} genislik={580} boyut={190} renk={RENK.mercan} />
    </>
  );
};

export default S01;
