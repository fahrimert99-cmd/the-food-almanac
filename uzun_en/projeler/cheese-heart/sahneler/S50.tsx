import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Her gün peynir mi: dengeli tabak solda, cevap sağda
const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [10, 25, 1830])}>
        <Etiket t={t} bas={K(0, "cheese")} capa={[430, 500]} konum={[230, 170]} metin="CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "every day")} metin={b.satirlar[0]} x={1500} y={190} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "about an ounce")} vurgu={b.vurgu!} not={b.not} x={1500} y={290} genislik={520} boyut={140} />
      <Not t={t} bas={K(1, "if the rest")} metin="If the rest of the day is light on:" x={1500} y={575} boyut={34} hiza="orta" genislik={700} />
      <Liste t={t} x={1280} y={640} aralik={84} boyut={40} isaret="onay" genislik={560} ogeler={[
        { bas: K(1, "saturated fat"), metin: "Saturated fat" },
        { bas: K(1, "sodium"), metin: "Sodium" },
      ]} />
      <Not t={t} bas={K(2, "practical reading")} metin="A practical reading of the evidence," x={1500} y={825} boyut={32} hiza="orta" genislik={700} agirlik={800} />
      <Not t={t} bas={K(2, "not a tested")} metin="not a tested prescription" x={1500} y={872} boyut={32} hiza="orta" genislik={700} renk={RENK.mercan} agirlik={800} />
    </>
  );
};
export default S50;
