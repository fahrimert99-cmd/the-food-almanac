// Sahne 28 — kalsiyum türleri: üçü de emilimi ~%20–25 düşürdü.
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [20, 30, 1880], [50, 80, 1740])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "Switching")} bitis={K(1, "In eight") - 0.1} metin="Switch the calcium type?" x={1240} y={400} boyut={46} agirlik={800} genislik={620} />
      <BaslikBlok t={t} bas={K(1, "In eight")} satirlar={b.satirlar} x={1240} y={220} boyut={108} />
      <Not t={t} bas={K(1, "eight healthy adults")} metin="8 healthy adults" x={1244} y={290} boyut={32} renk={RENK.gri} />
      <Liste t={t} x={1240} y={360} aralik={82} boyut={38} genislik={600} isaret="nokta" ogeler={[
        { bas: K(1, "carbonate"), metin: "CARBONATE", renk: RENK.altin },
        { bas: K(1, "citrate"), metin: "CITRATE", renk: RENK.altin },
        { bas: K(1, "acetate"), metin: "ACETATE", renk: RENK.altin },
      ]} />
      <VurguRozet t={t} bas={K(1, "about 20")} vurgu={b.vurgu!} not={b.not} x={1500} y={650} genislik={520} />
    </>
  );
};

export default S28;
