// Sahne 53
import React from "react";
import { Etiket, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" sinirla={false} pencere={kameraYolu(t, s.sure, [220, 0, 1920], [240, 14, 1870])}>
        <Etiket t={t} bas={K(0, "doze off")} bitis={K(1, "In one")} capa={[560, 330]} konum={[440, 150]} metin="DOZE OFF SOONER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "disturb")} bitis={K(1, "In one")} capa={[1290, 470]} konum={[1640, 180]} metin="LATER, DISTURBED" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(1, "In one") - 0.3, 0.6))} genislik={660} opak={0.94} />
      <Not t={t} bas={K(1, "small study")} metin="One small study" x={1650} y={180} hiza="orta" boyut={36} genislik={440} agirlik={800} />
      <Not t={t} bas={K(1, "men around")} metin="Men around 62" x={1650} y={240} hiza="orta" boyut={34} genislik={440} />
      <VurguRozet t={t} bas={K(1, "three drinks")} vurgu="~3 DRINKS" x={1650} y={330} genislik={440} boyut={76} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "doubled")} vurgu="2×" not="awake, second half of night" x={1650} y={520} genislik={440} boyut={150} renk={RENK.mercan} />
      <KaynakEtiketi t={t} metin="Landolt et al. · J Clin Psychopharmacol · 1996" bas={K(1, "In one")} />
    </>
  );
};

export default S53;
