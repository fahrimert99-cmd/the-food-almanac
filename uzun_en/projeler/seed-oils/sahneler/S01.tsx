import React from "react";
import { AdimAkisi, Baslik, BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, eout, ilerle,
  kameraYolu, kelimeZamani } from "../kutuphane";

// Kanca: soya yağı zararlı mı? → denemelerde –%30
const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const tYet = K(1, "Yet");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1820])}>
        <Etiket t={t} bas={K(0, "soybean oil")} capa={[540, 560]} konum={[870, 370]} metin="SOYBEAN OIL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "soybean oil") + 0.35} capa={[740, 780]} konum={[960, 690]} metin="SOYBEANS" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "harmful") - 0.4, 0.6))} genislik={780} opak={0.9} />
      <Baslik t={t} bas={K(0, "harmful")} bitis={tYet - 0.15} metin="HARMFUL?" x={1460} y={450} boyut={150} renk={RENK.mercan} hiza="orta" />
      <BaslikBlok t={t} bas={tYet} satirlar={b.satirlar} x={1460} y={210} boyut={90} hiza="orta" />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "American Heart")} />}
      <Not t={t} bas={K(1, "swapping")} metin="THE SWAP" x={1460} y={415} boyut={28} renk={RENK.altin} hiza="orta" agirlik={800} />
      <AdimAkisi t={t} x={1460} y={500} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "saturated fat"), metin: "SATURATED FAT", renk: RENK.mercan },
        { bas: K(1, "oils like"), metin: "OILS", renk: RENK.yesil },
      ]} />
      <VurguRozet t={t} bas={K(1, "about 30")} vurgu={b.vurgu!} not="heart disease, in trials" x={1460} y={610} genislik={440} boyut={150} />
    </>
  );
};

export default S01;
