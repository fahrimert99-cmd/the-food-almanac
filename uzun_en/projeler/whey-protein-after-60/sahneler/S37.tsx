// Sahne 37 — izolat mı konsantre mi; süt alerjisinde ikisi de değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "isolate")} capa={[400, 1060 - 250]} konum={[230, 520]} metin="ISOLATE" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "concentrate")} capa={[950, 1060 - 280]} konum={[1090, 520]} metin="CONCENTRATE" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1520} y={210} boyut={96} hiza="orta" />
      <Not t={t} bas={K(0, "lower in lactose")} metin="Isolate: usually much less lactose" x={1520} y={420} hiza="orta" genislik={620}
        boyut={34} renk={RENK.koyuYesil} agirlik={800} />
      <Ikon t={t} bas={K(1, "milk allergy")} ad="uyari" x={1580} y={630} boyut={110} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "milk allergy")} metin="True milk allergy?" x={1580} y={710} hiza="orta" genislik={600} boyut={38} agirlik={800} />
      <Not t={t} bas={K(1, "avoid both")} metin="Avoid both: whey is milk protein" x={1580} y={775} hiza="orta" genislik={600} boyut={30}
        renk={RENK.mercan} agirlik={800} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S37;
