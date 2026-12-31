// Sahne 4 — çeltik tarlası; kanal adı gökyüzünde, sonra soru. Alttaki imzalar pencere dışında.
import React from "react";
import { Baslik, Kamera, MARKA, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAs = K(1, "arsenic");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [160, 50, 1620], [200, 75, 1560])}>
        {[420, 960, 1420, 1650].map((x, i) => (
          <Parcaciklar key={x} t={t} bas={K(1, "picks up") + i * 0.08} kaynak={[x, 950]} hedef={[x, 520]} adet={14} aralik={0.14}
            kavis={-60} yayilma={90} hedefYayilma={150} boyut={8} renk={RENK.altin} tohum={`s04-${i}`} />
        ))}
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food Almanac")} bitis={c[1].bas - 0.2} metin={MARKA.ad.toUpperCase()} x={960} y={210} boyut={110}
        hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "why rice")} metin="WHY RICE?" x={960} y={150} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "more than")} bitis={tAs - 0.15} metin="MORE THAN OTHER GRAINS" x={960} y={275} boyut={54} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tAs} metin="IT PICKS UP ARSENIC" x={960} y={275} boyut={54} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
