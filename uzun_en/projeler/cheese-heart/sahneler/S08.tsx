// Sahne 8: AHA'nın günlük doymuş yağ sınırı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "saturated fat")} bitis={K(1, "Its") - 0.2} capa={[450, 440]} konum={[245, 880]} metin="SATURATED FAT" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(0, "American Heart")} />
      <Not t={t} bas={K(0, "To lower")} metin="TO LOWER LDL" x={1470} y={130} hiza="orta" genislik={600} boyut={34} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "keeping")} satirlar={m.baslik!.satirlar} x={1470} y={235} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "six percent")} vurgu="<6%" not="of calories" x={1270} y={340} genislik={330} boyut={110} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "thirteen grams")} vurgu={m.baslik!.vurgu!} not="on 2,000 calories" x={1660} y={340} genislik={330} boyut={110} />
      <VurguRozet t={t} bas={K(1, "ten percent")} vurgu="10%" not="cap in broader 2026 guidance" x={1465} y={650} genislik={520} boyut={110} renk={RENK.lacivert} />
    </>
  );
};

export default S08;
