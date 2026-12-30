// Sahne 18 — "işin aslı": büyük porsiyon günde 63–126 g (2–4.5 oz).
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, Panel, SP, VurguRozet, RENK, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [20, 20, 1860], [50, 60, 1730])}>
        <Etiket t={t} bas={K(1, "portion")} capa={[520, 430]} konum={[270, 210]} metin="LARGER PORTION" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "catch") - 0.1, 0.6))} genislik={780} />
      <BaslikBlok t={t} bas={K(1, "big")} satirlar={m.baslik!.satirlar} x={1860} y={260} boyut={110} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "63")} vurgu="63–126 g" not="a day" x={1610} y={460} genislik={470} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "2 to 4")} vurgu={m.baslik!.vurgu!} not="roughly" x={1610} y={662} genislik={470} />
      <Not t={t} bas={K(1, "depending")} metin="Depends on calorie needs" x={1610} y={880} hiza="orta" boyut={32} genislik={520} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S18;
