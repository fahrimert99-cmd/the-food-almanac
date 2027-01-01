import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yardimci = K(1, "shake");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "protein")} capa={[640, 760]} konum={[930, 880]} renk={RENK.koyuYesil} metin="EXTRA PROTEIN" />
        <Etiket t={t} bas={K(0, "training")} capa={[250, 300]} konum={[330, 180]} renk={RENK.koyuYesil} metin="TRAINING" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Not t={t} bas={K(0, "adults")} bitis={K(0, "only") - 0.5} metin="Healthy adults of all ages" x={1460} y={420} hiza="orta" genislik={700} boyut={40} />
      <BaslikBlok t={t} bas={K(0, "only")} satirlar={s.meta.baslik!.satirlar} x={1460} y={210} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "two thirds")} vurgu="≈ ⅔ LB" not="extra lean mass on top of training" x={1460} y={430} genislik={560} />
      <Liste t={t} x={1190} y={700} boyut={34} isaret="nokta" genislik={680} ogeler={[
        { bas: K(0, "shrank"), metin: "BENEFIT SHRANK WITH AGE", renk: RENK.mercan },
        { bas: yardimci, metin: "SHAKE: A MODEST HELPER", renk: RENK.yesil },
      ]} />
    </>
  );
};
export default S18;
