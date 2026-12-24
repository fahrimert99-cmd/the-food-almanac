// Sahne 52 — tartı artabilir
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, Ikon } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tMakale = K(2, "position"), tSis = K(3, "swelling"), tDr = K(3, "call");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])} />
      <BaslikBlok t={t} bas={K(1, "scale")} satirlar={b.satirlar} x={1570} y={220} boyut={100} hiza="orta" />
      <KaynakEtiketi t={t} bas={tMakale} metin="ISSN position stand, 2017" />
      <VurguRozet t={t} bas={K(2, "weight")} bitis={tSis - 0.1} vurgu="WEIGHT GAIN" not="the only consistently reported side effect"
        x={1570} y={480} genislik={580} boyut={78} />
      <VurguRozet t={t} bas={tSis} vurgu="SWELLING?" not="or anything unusual" x={1570} y={480} genislik={580} boyut={84} renk={RENK.mercan} />
      <Ikon t={t} bas={tDr} ad="ok" x={1570} y={710} zemin={RENK.koyuYesil} boyut={76} />
      <VurguRozet t={t} bas={tDr + 0.15} vurgu="CALL YOUR DOCTOR" x={1570} y={775} genislik={580} boyut={56} renk={RENK.koyuYesil} />
    </>
  );
};

export default S52;
