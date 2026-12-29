// Sahne 43 — sodyum: günlük sınır, sonra İsviçre ve işlenmiş Amerikan peyniri çubukları.
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSw = K(1, "Swiss"), tAm = K(2, "processed American");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={tSw} capa={[330, 430]} konum={[330, 220]} metin="SWISS" renk={RENK.yesil} />
        <Etiket t={t} bas={tAm} capa={[860, 760]} konum={[800, 925]} metin="PROCESSED AMERICAN" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "under 2,300") - 0.05} bitis={c[1].bas - 0.2} vurgu="< 2,300 mg" not="FDA daily value for sodium"
        x={1560} y={360} genislik={520} boyut={100} renk={RENK.lacivert} />
      <BaslikBlok t={t} bas={c[1].bas} satirlar={s.meta.baslik?.satirlar ?? []} x={1860} y={190} boyut={84} hiza="sag" />
      {t >= c[1].bas && (
        <CubukGrafik t={t} bas={c[1].bas + 0.3} x={1300} y={480} w={560} h={350} maks={500} birimEtiketi="mg sodium per ounce" cubuklar={[
          { etiket: "Swiss", deger: 55, metin: "55", renk: RENK.yesil, bas: K(1, "55") - 0.1 },
          { etiket: "American", deger: 470, metin: "470", renk: RENK.mercan, bas: K(2, "470") - 0.1 },
        ]} />
      )}
    </>
  );
};

export default S43;
