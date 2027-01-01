// Sahne 57 — sirke vb. gerekmez; FDA: akan su, nazik ovma, sert ürüne fırça.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, Not } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1830])}>
        <Etiket t={t} bas={K(1, "running water")} capa={[955, 400]} konum={[1330, 300]} metin="RUNNING WATER" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "with a brush")} capa={[1660, 775]} konum={[1690, 560]} metin="BRUSH" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "firm produce")} capa={[1300, 620]} konum={[1520, 420]} metin="FIRM PRODUCE" renk={RENK.koyuYesil} />
      </Kamera>
      <Liste t={t} x={1380} y={120} aralik={66} boyut={34} isaret="carpi" genislik={600} ogeler={[
        { bas: K(0, "vinegar"), metin: "VINEGAR", renk: RENK.mercan, bitis: son },
        { bas: K(0, "baking soda"), metin: "BAKING SODA", renk: RENK.mercan, bitis: son },
        { bas: K(0, "soap"), metin: "SOAP", renk: RENK.mercan, bitis: son },
        { bas: K(0, "special wash"), metin: "SPECIAL WASH", renk: RENK.mercan, bitis: son },
      ]} />
      <KaynakEtiketi t={t} bas={K(1, "FDA")} metin="FDA ADVICE" />
      <BaslikBlok t={t} bas={K(1, "plain running")} satirlar={["PLAIN", "WATER"]} x={80} y={280} boyut={100} />
      <Not t={t} bas={K(1, "gentle rubbing")} metin="+ gentle rubbing" x={84} y={500} boyut={36} agirlik={800} />
    </>
  );
};

export default S57;
