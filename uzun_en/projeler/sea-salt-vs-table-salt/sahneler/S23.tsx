// Sahne 23 — tiroit iyot ister: hormonlar, metabolizma, günde 150 mcg, besinden gelmeli.
import React from "react";
import { AdimAkisi, Baslik, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDoz = c[2].bas - 0.2, tSon = c[3].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <Baslik t={t} bas={K(0, "Your thyroid")} metin="YOUR THYROID" x={1500} y={160} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "needs iodine")} metin="NEEDS IODINE" x={1500} y={270} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "front of your neck")} bitis={tDoz} metin="small gland at the front of your neck" x={1500} y={370} boyut={30} hiza="orta" font="inter" renk={RENK.lacivert} agirlik={700} />
      {t < tDoz + 0.5 && (
        <div style={{ opacity: Math.max(0, Math.min(1, (tDoz - t) / 0.4 + 1)) }}>
          <AdimAkisi t={t} x={1500} y={520} boyut={32} numarali={false} adimlar={[
            { bas: K(0, "iodine"), metin: "IODINE", renk: RENK.altin },
            { bas: K(0, "hormones"), metin: "HORMONES", renk: RENK.mercan },
          ]} />
          <AdimAkisi t={t} x={1500} y={640} boyut={32} numarali={false} adimlar={[
            { bas: K(1, "metabolism"), metin: "→ METABOLISM", renk: RENK.yesil },
          ]} />
        </div>
      )}
      <VurguRozet t={t} bas={K(2, "150 micrograms")} vurgu="150 mcg" not="a day for adults" x={1500} y={390} genislik={500} boyut={120} />
      <Baslik t={t} bas={K(3, "tiny amount")} bitis={tSon + 2.6} metin="TINY BY WEIGHT" x={1500} y={700} boyut={64} hiza="orta" renk={RENK.altin} />
      <Baslik t={t} bas={K(3, "cannot make")} metin="YOUR BODY CAN'T MAKE IT" x={1500} y={790} boyut={52} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(3, "from food")} metin="IT COMES FROM FOOD" x={1500} y={875} boyut={52} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S23;
