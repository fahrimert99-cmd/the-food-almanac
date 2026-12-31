// Sahne 16 — 24 haftalık deneme: etki sürüyor mu?
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t1 = K(1, "24 week") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(1, "psyllium husk")} capa={[480, 390]} konum={[420, 190]} metin="PSYLLIUM HUSK" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={t1} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "does it last")} bitis={t1} metin="DOES IT LAST?" x={1575} y={460} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={t1 + 0.2} metin="24 WEEKS" x={1575} y={220} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "286")} metin="286 adults with high LDL" x={1575} y={320} boyut={38} hiza="orta" genislik={620} agirlik={800} />
      <Not t={t} bas={K(1, "10 grams")} metin="foods with about 10 g a day" x={1575} y={390} boyut={34} hiza="orta" genislik={620} />
      <VurguRozet t={t} bas={K(1, "5 percent")} vurgu="–5.3%" not="LDL versus control at 10.2 g a day" x={1575} y={520} genislik={540} boyut={160} />
    </>
  );
};

export default S16;
