// Sahne 33 — kuru pinto fasulyesi: bardağı 17 sent.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1790])}>
        <Etiket t={t} bas={K(0, "Dried beans")} capa={[640, 660]} konum={[1080, 260]} metin="DRIED BEANS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(1, "USDA")} />
      <BaslikBlok t={t} bas={K(1, "dried pinto")} satirlar={m.baslik!.satirlar} x={1650} y={260} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "17 cents")} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1650} y={350} genislik={400} boyut={150} />
      <Not t={t} bas={K(1, "the lowest")} metin="Lowest of 92 vegetables and legumes" x={1650} y={640} hiza="orta" genislik={420} boyut={34} agirlik={800} />
      <Not t={t} bas={K(2, "Prices move")} metin="Prices move" x={1650} y={780} hiza="orta" genislik={420} boyut={30} renk={RENK.gri} />
    </>
  );
};

export default S33;
