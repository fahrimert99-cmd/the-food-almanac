// Sahne 12 — katılımcılar: kemik yoğunluğu omurga ve kalçada ölçüldü.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKadin = K(0, "1,413"), tErkek = K(0, "1,125");
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 20, 1890], [30, 50, 1800])}>
        <Etiket t={t} bas={tKadin} capa={[430, 380]} konum={[180, 250]} metin="1,413 WOMEN" renk={RENK.mercan} />
        <Etiket t={t} bas={tErkek} capa={[720, 400]} konum={[980, 240]} metin="1,125 MEN" renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {/* önce ölçüm yerleri */}
      <Baslik t={t} bas={K(0, "bone density")} metin="BONE DENSITY" x={1500} y={230} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "spine")} metin="Spine" x={1500} y={310} boyut={40} hiza="orta" agirlik={800} bitis={tKadin - 0.4} />
      <Not t={t} bas={K(0, "three places")} metin="+ 3 places on the hip" x={1500} y={372} boyut={40} hiza="orta" agirlik={800} bitis={tKadin - 0.4} />
      {/* sonra katılımcı sayısı ve yaş */}
      <VurguRozet t={t} bas={tKadin} vurgu={s.meta.baslik!.vurgu!} not="WOMEN AND MEN" x={1500} y={320} genislik={480} boyut={130} />
      <VurguRozet t={t} bas={K(0, "just under 60")} vurgu="UNDER 60" not="average age" x={1500} y={580} genislik={480} boyut={96} renk={RENK.koyuYesil} />
    </>
  );
};

export default S12;
