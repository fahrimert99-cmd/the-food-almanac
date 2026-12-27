// Sahne 53
import React from "react";
import { Kamera, kameraYolu, kelimeZamani, RENK, SP, BaslikBlok, Etiket, KaynakEtiketi, Not, VurguRozet, eout, ilerle } from "../kutuphane";

// Solda resim ve etiketler, sağda başlık ve temkinli sonuç
const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  const son = K(2, "Blood") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1840])}>
        <Etiket t={t} bas={K(1, "rice")} capa={[420, 500]} konum={[410, 235]} metin="RICE: EARLIER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "vegetables")} bitis={son} capa={[850, 385]} konum={[1250, 470]} metin="VEGETABLES: LATER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "main")} bitis={son} capa={[690, 800]} konum={[1250, 760]} metin="MAIN DISH: LATER" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Imai et al. · 2020" bas={K(1, "Kyoto")} />
      <BaslikBlok t={t} bas={K(0, "split")} satirlar={m.satirlar} x={1440} y={190} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "lower")} vurgu="TENDED LOWER" not="blood sugar, vs one late dinner" x={1440} y={460} boyut={84}
        genislik={620} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "statistically")} metin="Not statistically firm" x={1440} y={730} hiza="orta" genislik={700} boyut={40} agirlik={800} renk={RENK.mercan} />
      <Not t={t} bas={K(2, "firm")} metin={m.not!} x={1440} y={800} hiza="orta" genislik={700} boyut={34} />
    </>
  );
};

export default S53;
