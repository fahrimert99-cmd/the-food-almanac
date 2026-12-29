// Sahne 24 — yaşla su azalır: aynı alkol daha yüksek düzeye çıkar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAyni = K(1, "same amount"), tYuksek = K(1, "higher level");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(0, "less body water")} bitis={tAyni - 0.2} capa={[850, 720]} konum={[1180, 790]} metin="LESS BODY WATER" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={tAyni} capa={[455, 640]} konum={[580, 190]} metin="SAME AMOUNT" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tAyni + 0.15} capa={[850, 710]} konum={[1080, 420]} metin="SAME AMOUNT" renk={RENK.altin} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Liste t={t} x={1260} y={300} boyut={40} aralik={96} isaret="nokta" genislik={620}
        ogeler={[
          { bas: K(0, "as we age"), metin: "AS WE AGE:", renk: RENK.lacivert, bitis: c[1].bas - 0.2 },
          { bas: K(0, "less muscle"), metin: "LESS MUSCLE", renk: RENK.mercan, bitis: c[1].bas - 0.2 },
          { bas: K(0, "less body water"), metin: "LESS BODY WATER", renk: RENK.mercan, bitis: c[1].bas - 0.2 },
        ]} />
      <BaslikBlok t={t} bas={tYuksek - 0.35} satirlar={s.meta.baslik?.satirlar ?? []} x={1850} y={520} boyut={104} hiza="sag" adim={0.35} />
    </>
  );
};

export default S24;
