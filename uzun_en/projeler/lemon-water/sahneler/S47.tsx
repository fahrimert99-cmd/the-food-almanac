// Sahne 47 — 4. ipucu: fırçalamadan önce bir saat bekle.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [20, 0, 1880], [60, 0, 1790])}>
        <Etiket t={t} bas={K(1, "brushing")} capa={[320, 260]} konum={[610, 190]} metin="TOOTHBRUSH" renk={RENK.lacivert} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Wait")} satirlar={b.satirlar} x={1120} y={170} boyut={104} />
      <VurguRozet t={t} bas={K(1, "hour")} vurgu={b.vurgu!} x={1360} y={390} genislik={470} boyut={120} />
      <Liste t={t} x={1120} y={630} boyut={36} aralik={92} genislik={720} isaret="nokta" ogeler={[
        { bas: K(2, "softened"), metin: "Acid softens enamel", renk: RENK.mercan },
        { bas: K(2, "scrub away"), metin: "Easier to scrub away", renk: RENK.mercan },
        { bas: K(2, "saliva"), metin: "Give saliva time to repair", renk: RENK.yesil },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S47;
