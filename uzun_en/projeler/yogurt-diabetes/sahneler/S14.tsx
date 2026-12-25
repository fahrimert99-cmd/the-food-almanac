// Sahne 14 — Harvard'da tüketim azdı; Hollanda öncülüğünde ikinci derleme.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Panel, RENK, SP, BaslikBlok, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(0, "didn't eat much"), tIki = K(1, "2 or more"), tIkinci = K(2, "second research");
  const bitis = tIkinci - 0.15;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])}>
        <Etiket t={t} bas={K(2, "Netherlands") - 0.05} capa={[728, 200]} konum={[250, 250]} metin="THE NETHERLANDS" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={780} opak={0.85} />
      <BaslikBlok t={t} bas={tAz - 0.1} bitis={bitis} satirlar={["HARVARD:", "NOT MUCH"]} x={1540} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={tIki - 0.05} bitis={bitis} vurgu="2+" not="servings a week · top group" x={1540} y={420} genislik={480} boyut={170} />
      {t >= tIkinci && <KaynakEtiketi t={t} bas={tIkinci} metin={s.meta.etiket!} />}
      <>
        <VurguRozet t={t} bas={K(2, "22 long-term") - 0.05} vurgu="22" not="long-term dairy studies" x={1550} y={140} genislik={480} boyut={150} />
        <VurguRozet t={t} bas={K(2, "580,000") - 0.05} vurgu="≈580,000" not="nearly 580,000 people" x={1550} y={425} genislik={520} boyut={120}
          renk={RENK.koyuYesil} />
      </>
    </>
  );
};

export default S14;
