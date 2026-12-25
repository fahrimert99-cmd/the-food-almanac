// Sahne 31 — Cochrane 2021: kurallara uyan tek çalışma.
import React from "react";
import { Etiket, Baslik, BaslikBlok, Kamera, KaynakEtiketi, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "capsules")} capa={[560, 540]} konum={[330, 190]} metin="HIBISCUS CAPSULES" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "Cochrane")} />}
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={820} />
      <Baslik t={t} bas={K(0, "strict standards")} metin="STRICT STANDARDS" x={1500} y={190} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <BaslikBlok t={t} bas={K(0, "just one trial")} satirlar={s.meta.baslik!.satirlar} x={1500} y={300} boyut={128} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "60 adults")} vurgu="60" not="ADULTS" x={1340} y={535} genislik={270} boyut={96} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "eight weeks")} vurgu="8" not="WEEKS" x={1660} y={535} genislik={270} boyut={96} />
      <Liste t={t} x={1210} y={750} boyut={32} genislik={660} aralik={70} isaret="nokta" ogeler={[
        { bas: K(1, "type 2 diabetes"), metin: "TYPE 2 DIABETES", renk: RENK.lacivert },
        { bas: K(1, "or placebo"), metin: "CAPSULES VS PLACEBO", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S31;
