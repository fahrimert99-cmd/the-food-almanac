// Sahne 15 — ABD çalışması: lokanta solda, sağda sayılar.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tUS = K(0, "United"), tOther = K(0, "other way"), tW = K(1, "80,600"), tM = K(1, "43,306"), tG = K(1, "daily glass"),
    t8 = K(1, "8 percent"), tHip = K(1, "hip");
  const x = 1500;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1840])}>
        <Etiket t={t} bas={tG} capa={[480, 420]} konum={[800, 200]} metin="DAILY GLASS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={tUS} metin={`${b.satirlar[0]} ${b.satirlar[1]}`} x={x} y={190} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tOther} metin="pointed the other way" x={x} y={260} hiza="orta" genislik={640} boyut={36} />
      <Not t={t} bas={tW} metin="80,600 women past menopause" x={x} y={360} hiza="orta" genislik={720} boyut={38} agirlik={800} />
      <Not t={t} bas={tM} metin="43,306 men over 50" x={x} y={425} hiza="orta" genislik={720} boyut={38} agirlik={800} />
      <VurguRozet t={t} bas={t8} vurgu={b.vurgu!} x={x} y={540} genislik={460} boyut={180} renk={RENK.koyuYesil} />
      <Not t={t} bas={tHip - 0.3} metin="lower hip fracture risk per daily glass" x={x} y={805} hiza="orta" genislik={520} boyut={36} agirlik={800} />
    </>
  );
};

export default S15;
