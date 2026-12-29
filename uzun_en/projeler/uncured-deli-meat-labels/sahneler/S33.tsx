import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Çataldaki dilim solda; sağda tek dilimden 2 ons'a sodyum
const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 36, 1780])}>
        <Etiket t={t} bas={K(0, "16 gram")} capa={[470, 470]} konum={[235, 250]} metin="1 SLICE · 16 g" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "turkey breast")} capa={[560, 730]} konum={[890, 910]} metin="PACKAGED TURKEY" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Department")} metin="USDA FoodData Central" />
      <BaslikBlok t={t} bas={K(0, "one 16")} satirlar={b.satirlar} x={1480} y={220} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "144")} vurgu={b.vurgu!} not="sodium · average packaged turkey" x={1480} y={320} genislik={540} boyut={130} />
      <VurguRozet t={t} bas={K(1, "509")} vurgu="509 mg" not="sodium in 2 ounces" x={1480} y={620} genislik={540} boyut={150}
        renk={RENK.mercan} />
    </>
  );
};

export default S33;
