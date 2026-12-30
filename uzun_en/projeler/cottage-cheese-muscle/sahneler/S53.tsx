// Sahne 53 — bir kase: protein ve sodyum.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* alt soldaki imza pencere dışında */}
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [20, 0, 1800], [50, 0, 1740])}>
        <Etiket t={t} bas={K(0, "protein")} capa={[440, 500]} konum={[230, 250]} metin="PROTEIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "sodium")} capa={[890, 390]} konum={[900, 170]} metin="SODIUM" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.4))} genislik={1060} />
      <KaynakEtiketi t={t} bas={K(0, "2 percent")} metin="USDA FoodData Central" />
      <BaslikBlok t={t} bas={K(0, "cup")} satirlar={s.meta.baslik!.satirlar} x={1480} y={190} boyut={120} hiza="orta" />
      <Not t={t} bas={K(0, "2 percent")} metin="2% cottage cheese" x={1480} y={265} hiza="orta" genislik={600} boyut={36} />
      <VurguRozet t={t} bas={K(0, "25")} vurgu="≈25 g" not="protein" x={1480} y={350} genislik={440} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "725")} vurgu="≈725 mg" not="sodium" x={1480} y={570} genislik={440} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "handy")} metin="Handy, not special" x={1480} y={820} hiza="orta" genislik={700} boyut={48} agirlik={800} />
    </>
  );
};

export default S53;
