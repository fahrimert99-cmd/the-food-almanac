// Sahne 50 — D vitamini: kalsiyum emilimi, 800 IU, besin ya da takviye.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAbs = K(0, "absorb"), t800 = K(1, "800"), tProv = K(2, "provider"), tFood = K(2, "food"), tSup = K(2, "supplement");
  const [sc, al] = pop(t, tSup, 0.5);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={tFood} capa={[420, 570]} konum={[330, 330]} metin="FOOD" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(1, "MedlinePlus")} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={0.1} metin="VITAMIN D" x={1570} y={190} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <div style={{ opacity: 1 - eout(ilerle(t, t800 - 0.3, 0.3)) }}>
        <Not t={t} bas={tAbs} metin="helps your body absorb calcium" x={1570} y={290} boyut={40} hiza="orta" genislik={460} />
      </div>
      <VurguRozet t={t} bas={t800} vurgu="800 IU" not="a day over age 70" x={1570} y={290} genislik={460} boyut={120} />
      <Not t={t} bas={tProv} metin="Ask your provider" x={1570} y={590} boyut={36} hiza="orta" genislik={480} agirlik={800} />
      <div style={{ position: "absolute", left: 1570, top: 670, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="SUPPLEMENT" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S50;
