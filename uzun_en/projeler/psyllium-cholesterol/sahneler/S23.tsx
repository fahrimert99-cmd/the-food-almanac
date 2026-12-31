// Sahne 23 — 1992 çapraz çalışma: görsel, sonra LDL çubukları.
import React from "react";
import { Baslik, BaslikBlok, CubukGrafik, Etiket, Kamera, KaynakEtiketi, Not, Ortu, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tG = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "tested this")} bitis={tG - 0.3} capa={[1020, 760]} konum={[1420, 840]} metin="PSYLLIUM" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "20 men")} bitis={tG - 0.2} satirlar={b.satirlar} x={1560} y={300} boyut={102} hiza="orta" />
      <Not t={t} bas={K(0, "crossover")} bitis={tG - 0.2} metin="Crossover trial" x={1560} y={520} hiza="orta" boyut={38} />
      <Not t={t} bas={K(0, "raised cholesterol")} bitis={tG - 0.2} metin="Raised cholesterol" x={1560} y={580} hiza="orta" boyut={34}
        renk={RENK.mercan} agirlik={800} genislik={500} />
      <Ortu a={0.95 * eout(ilerle(t, tG - 0.15, 0.5))} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "1992")} />
      {t >= tG && (
        <>
          <Baslik t={t} bas={tG + 0.1} metin="LDL CHOLESTEROL" x={960} y={180} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
          <CubukGrafik t={t} bas={K(1, "184")} x={360} y={390} w={1200} h={420} maks={200} cubuklar={[
            { etiket: "Start", deger: 184, metin: "184", renk: RENK.lacivert, bas: K(1, "184") - 0.3 },
            { etiket: "Placebo fiber", deger: 179, metin: "179", renk: RENK.altin, bas: K(2, "179") },
            { etiket: "Psyllium", deger: 169, metin: "169", renk: RENK.yesil, bas: K(2, "169") },
          ]} />
          <Not t={t} bas={K(2, "15 grams")} metin="Psyllium taken at 15 grams a day" x={960} y={890} hiza="orta" boyut={34} agirlik={800} />
        </>
      )}
    </>
  );
};

export default S23;
