// Sahne 47 — EMA: her 10–15 g porsiyonla en az 150 mL sıvı.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "liquid")} capa={[1120, 560]} konum={[1110, 100]} metin="LIQUID" renk="#5B8FA8" />
        <Etiket t={t} bas={K(0, "serving")} capa={[740, 720]} konum={[420, 600]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="European Medicines Agency" bas={K(0, "European")} />
      <VurguRozet t={t} bas={K(0, "150 milliliters")} vurgu="150 mL" not="at least, of liquid" x={260} y={200} genislik={400} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "a bit under")} metin="A bit under ⅔ of a cup" x={260} y={410} hiza="orta" genislik={420} agirlik={800} />
      <VurguRozet t={t} bas={K(0, "with each")} vurgu="10–15 g" not="with each serving" x={1660} y={240} genislik={420} />
      <Not t={t} bas={K(0, "plus plenty")} metin="+ plenty of fluid through the day" x={1660} y={520} boyut={40} hiza="orta" genislik={380}
        agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S47;
