// Sahne 49
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aPanel = eout(ilerle(t, K(1, "poor sleep") - 0.2, 0.6));
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1850])}>
        <Etiket t={t} bas={K(1, "ask about")} bitis={K(2, "American")} capa={[1000, 560]} konum={[960, 190]} metin="ASK ABOUT IT" renk={RENK.yesil} />
      </Kamera>
      <Panel a={aPanel} genislik={760} opak={0.9} />
      <Not t={t} bas={K(1, "weeks")} metin="Poor sleep for weeks?" x={1840} y={170} hiza="sag" boyut={36} genislik={520} />
      <Baslik t={t} bas={K(1, "cognitive")} metin="CBT FOR" x={1840} y={300} boyut={104} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "insomnia")} metin="INSOMNIA" x={1840} y={420} boyut={104} hiza="sag" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "first treatment")} vurgu="FIRST CHOICE" not="therapy for insomnia, not a drink" x={1600} y={530} genislik={500} boyut={76} />
      <Not t={t} bas={K(2, "adults")} metin="For adults with long-lasting insomnia" x={1840} y={760} hiza="sag" boyut={30} genislik={520} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(2, "American")} />}
    </>
  );
};

export default S49;
