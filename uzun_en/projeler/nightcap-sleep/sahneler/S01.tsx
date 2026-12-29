// Sahne 1: yatak başındaki bardak; on erkek, üç kadeh, iki kat uyanıklık.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOn = K(0, "ten men"), tUc = K(0, "three drinks"), tIki = K(0, "doubled");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Etiket t={t} bas={K(0, "nightcap")} capa={[520, 720]} konum={[250, 640]} metin="NIGHTCAP" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "sleep lab")} metin="SLEEP LAB STUDY" x={1520} y={170} boyut={62} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tOn} metin="10 men, around 62" x={1520} y={220} hiza="orta" genislik={600} boyut={36} />
      <Not t={t} bas={tUc} metin="About 3 drinks in the evening" x={1520} y={320} hiza="orta" genislik={640} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tIki} metin="AWAKE LATER" x={1520} y={480} boyut={108} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "later")} vurgu="2×" not="second half of the night" x={1520} y={570} boyut={190} genislik={460} />
    </>
  );
};

export default S01;
