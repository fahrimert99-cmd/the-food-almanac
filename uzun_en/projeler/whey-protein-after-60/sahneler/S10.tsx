// Sahne 10 — 30 çalışma, 2.105 kişi; en net kazanç alt vücut kuvveti.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const cik = c[1].bas - 0.15;
  const tEsli = K(1, "paired with");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={tEsli} capa={[885, 470]} konum={[1190, 220]} metin="WHEY" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "strength training")} capa={[960, 780]} konum={[1230, 920]} metin="STRENGTH TRAINING" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "30 studies")} bitis={cik} metin="30 STUDIES" x={1520} y={270} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "2,105")} bitis={cik} vurgu={b.vurgu!} not={b.not} x={1520} y={370} genislik={460} boyut={130} />
      <Baslik t={t} bas={K(0, "aged 60")} bitis={cik} metin="AGED 60 AND OLDER" x={1520} y={650} boyut={48} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "clearest win")} metin="CLEAREST WIN" x={1540} y={330} boyut={34} hiza="orta" renk={RENK.altin} font="inter" aralik={5} />
      <Baslik t={t} bas={K(1, "lower body")} metin={b.satirlar[0]} x={1540} y={425} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={tEsli} metin="WHEY + STRENGTH TRAINING" x={1540} y={570} boyut={32} hiza="orta" renk={RENK.lacivert} agirlik={800} genislik={640} />

    </>
  );
};

export default S10;
