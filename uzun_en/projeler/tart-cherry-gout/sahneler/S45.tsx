// Sahne 45: tatlı içecekler ve gut (Choi & Curhan 2008).
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sayac } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tN = K(1, "46,393");
  const n = Number(sayac(t, tN, 46393, 0.9)).toLocaleString("en-US");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(1, "sugary soft drinks")} capa={[420, 340]} konum={[960, 250]} metin="SUGARY SOFT DRINKS" renk={RENK.mercan} boyut={28} />
        <Etiket t={t} bas={K(1, "fruit juice")} capa={[760, 660]} konum={[1070, 640]} metin="FRUIT JUICE" renk={RENK.altin} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Sweet drinks")} satirlar={s.meta.baslik!.satirlar} x={1850} y={200} boyut={92} hiza="sag" />
      <VurguRozet t={t} bas={tN} vurgu={n} not="men in the study" x={1600} y={380} genislik={460} boyut={100} renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "more new cases")} metin="LINKED: MORE NEW CASES" x={1500} y={790} hiza="orta" genislik={700} boyut={38} agirlik={800} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "may raise risk")} metin="JUICE MAY RAISE RISK TOO" x={1500} y={860} hiza="orta" genislik={700} boyut={38} agirlik={800} renk={RENK.altin} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "In a study")} y={26} />
    </>
  );
};

export default S45;
