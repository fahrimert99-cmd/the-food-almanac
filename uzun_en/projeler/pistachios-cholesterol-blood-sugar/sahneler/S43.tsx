// Sahne 43 — diyet kalitesi puanı yükseldi; iyi bir değiş tokuş.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const gec = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1800])}>
        <Etiket t={t} bas={K(0, "pistachio weeks")} capa={[270, 540]} konum={[210, 250]} metin="PISTACHIOS" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "Diet quality")} bitis={gec} satirlar={b.satirlar} x={1500} y={190} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "about 7")} bitis={gec} vurgu={b.vurgu!} not="points" x={1500} y={390} genislik={400} boyut={140} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "Healthy Eating Index")} bitis={gec} metin="Healthy Eating Index" genislik={700} x={1500} y={650} hiza="orta" boyut={44} agirlik={800} />
      <Not t={t} bas={K(1, "how closely")} bitis={gec} metin="How closely a diet follows US dietary guidance" x={1500} y={725} hiza="orta" genislik={600} boyut={32} />
      <BaslikBlok t={t} bas={K(2, "nutritious snack")} satirlar={["A GOOD", "SWAP"]} x={1500} y={300} boyut={150} hiza="orta" />
      <Not t={t} bas={K(2, "even when")} metin="even when the glucose meter doesn't notice" x={1500} y={590} hiza="orta" genislik={600} boyut={40} />
    </>
  );
};

export default S43;
