// Sahne 31 — Women's Health Initiative: ~30.000 kadın, üç madde yeni hipertansiyonu öngörmedi.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ikinci = K(1, "Again");
  return (
    <>
      {/* pencere gravür çerçevesinin içinde kalır: alttaki sahte imzalar görünmez */}
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [100, 58, 1720], [140, 70, 1640])}>
        <Etiket t={t} bas={K(0, "postmenopausal")} capa={[800, 250]} konum={[1180, 190]} metin="POSTMENOPAUSAL WOMEN" renk={RENK.altin}
          bitis={ikinci - 0.1} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "30,000")} vurgu="≈30,000" not="women followed" x={1600} y={380} genislik={440} bitis={ikinci - 0.1} />
      <Panel a={eout(ilerle(t, ikinci - 0.1, 0.5))} taraf="sag" genislik={900} />
      <BaslikBlok t={t} bas={ikinci} satirlar={["NEW HIGH", "BLOOD PRESSURE?"]} x={1860} y={220} boyut={78} hiza="sag" />
      <Liste t={t} x={1240} y={440} aralik={100} boyut={42} isaret="carpi" genislik={600} ogeler={[
        { bas: K(1, "coffee"), metin: "COFFEE", renk: RENK.lacivert },
        { bas: K(1, "decaf"), metin: "DECAF", renk: RENK.lacivert },
        { bas: K(1, "total caffeine"), metin: "TOTAL CAFFEINE", renk: RENK.lacivert },
      ]} />
      <div style={{ opacity: sol(t, 1e9) }}>
        <Not t={t} bas={K(1, "predicted")} metin="none predicted new cases" x={1860} y={760} hiza="sag" genislik={640} boyut={36} />
      </div>
    </>
  );
};

export default S31;
