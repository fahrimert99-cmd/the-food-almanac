// Sahne 48 — sıvı, lifi yavaş ekle, günlük 22–34 g
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFiber = K(0, "add other fiber"), tNih = K(1, "The National"), tAdding = K(2, "Adding it");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "drinking fluids")} capa={[660, 640]} konum={[230, 330]} metin="KEEP DRINKING" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={tNih} />
      <Baslik t={t} bas={tFiber} bitis={tNih - 0.1} metin="ADD OTHER FIBER" x={1140} y={230} boyut={80} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "gradually")} bitis={tNih - 0.1} metin="GRADUALLY" x={1140} y={345} boyut={104} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "22 to 34")} bitis={tAdding - 0.1} vurgu="22–34 g" not="fiber a day, adults" x={1500} y={160}
        genislik={460} boyut={120} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "depending on age")} bitis={tAdding - 0.1} metin="depends on age and sex" x={1500} y={400} hiza="orta" />
      <Baslik t={t} bas={tAdding + 0.4} metin="GO GRADUALLY" x={1140} y={230} boyut={96} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "notice how")} metin="NOTICE HOW YOU RESPOND" x={1144} y={340} boyut={52} renk={RENK.lacivert} />
    </>
  );
};

export default S48;
