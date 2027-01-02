// Sahne 51 — kolay çiğnenen biçimler; araştırmalar bütün bademle yapıldı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [0, 20, 1800])}>
        <Etiket t={t} bas={K(0, "finely ground")} metin="FINELY GROUND" renk={RENK.altin} capa={[760, 520]} konum={[1080, 690]} />
        <Etiket t={t} bas={K(0, "almond butter")} metin="ALMOND BUTTER" renk={RENK.altin} capa={[790, 320]} konum={[980, 130]} />
        <Etiket t={t} bas={K(1, "whole almonds")} metin="WHOLE ALMONDS" renk={RENK.yesil} capa={[330, 500]} konum={[290, 170]} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1850} y={230} boyut={112} hiza="sag" />
      <Not t={t} bas={K(0, "thin sliced")} metin={b.not!} x={1850} y={410} hiza="sag" boyut={32} genislik={640} />
      <Not t={t} bas={K(1, "Most of the")} metin="MOST CHOLESTEROL RESEARCH" x={1570} y={540} hiza="orta" boyut={30} agirlik={800} renk={RENK.koyuYesil} genislik={600} />
      <VurguRozet t={t} bas={K(1, "whole almonds") + 0.25} vurgu="WHOLE" not="almonds" x={1570} y={590} genislik={420} renk={RENK.yesil} boyut={92} />
      <Not t={t} bas={K(1, "may differ")} metin="These forms: effect may differ" x={1570} y={800} hiza="orta" boyut={34} agirlik={800} renk={RENK.mercan} genislik={600} />
    </>
  );
};

export default S51;
