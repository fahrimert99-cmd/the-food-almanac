// Sahne 23 — küçük Avustralya denemesi: 24 yetişkin, tip 2 diyabet, patates ya da basmati pirinç akşam yemeği.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tYemek = K(1, "ate balanced");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 4, 1840])}>
        <Etiket t={t} bas={K(1, "potatoes")} metin="POTATOES" capa={[400, 500]} konum={[250, 880]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "basmati rice")} metin="BASMATI RICE" capa={[1180, 500]} konum={[1660, 880]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Australian")} metin="A SMALL AUSTRALIAN TRIAL" x={960} y={105} boyut={72} hiza="orta" renk={RENK.koyuYesil} bitis={c[1].bas - 0.2} />
      <Baslik t={t} bas={tYemek} metin="POTATO OR RICE DINNER" x={960} y={105} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
      {t < tYemek - 0.2 && (
        <AdimAkisi t={t} x={1050} y={105} boyut={32} numarali={false} adimlar={[
          { bas: K(1, "Twenty-four"), metin: "24 ADULTS · TYPE 2 DIABETES", renk: RENK.altin },
          { bas: K(1, "average age"), metin: "AVERAGE AGE 58", renk: RENK.koyuYesil },
        ]} />
      )}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S23;
