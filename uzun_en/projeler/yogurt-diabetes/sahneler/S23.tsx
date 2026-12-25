// Sahne 23 — adil test: rastgele deneme; FDA 20 müdahale çalışması buldu.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "chance decides")} capa={[1035, 685]} konum={[1020, 250]} metin="CHANCE DECIDES" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "eats yogurt")} capa={[480, 530]} konum={[360, 250]} metin="WHO EATS YOGURT" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fair test")} satirlar={s.meta.baslik!.satirlar} x={1560} y={230} boyut={124} hiza="orta" />
      <KaynakEtiketi t={t} metin="FDA · 2024" bas={K(1, "FDA")} />
      <VurguRozet t={t} bas={K(1, "20")} vurgu="20" not="intervention studies on yogurt and diabetes measures" x={1560} y={520} genislik={460} boyut={170} />
    </>
  );
};

export default S23;
