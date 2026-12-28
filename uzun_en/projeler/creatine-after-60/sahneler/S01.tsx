// Sahne 1 — açılış: kreatin + ağırlık çalışması, 22 deneme, +3 lb yağsız doku.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tDeneme = K(1, "22 trials");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 16, 1820])}>
        <Etiket t={t} bas={K(0, "creatine")} capa={[640, 590]} konum={[905, 290]} metin="CREATINE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "weight training")} capa={[1160, 640]} konum={[1130, 850]} metin="WEIGHT TRAINING" renk={RENK.yesil} />
      </Kamera>
      {/* giriş sorusu, sonra deneme sayısı */}
      <Baslik t={t} bas={K(0, "over 60")} bitis={tDeneme - 0.25} metin="OVER 60?" x={1540} y={420} boyut={140} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tDeneme} metin={b.satirlar[0]} x={1540} y={290} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "older adults")} metin="OLDER ADULTS" x={1540} y={385} hiza="orta" genislik={600} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "three extra pounds")} vurgu={b.vurgu!} not={b.not} x={1540} y={500} genislik={500} boyut={150} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={tDeneme} />
    </>
  );
};

export default S01;
