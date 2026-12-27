// Sahne 43 — 65 yaş üstü protein: mutfak solda, hesap sağda.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t2 = K(1, "For a 150");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [10, 20, 1830])} />
      <Baslik t={t} bas={K(0, "international")} metin="EXPERT GROUP ADVICE" x={1500} y={170} boyut={56} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "over 65")} metin="AGE OVER 65" x={1500} y={250} boyut={56} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "1 to 1.2")} bitis={t2 - 0.2} vurgu="1–1.2 g" not="protein per kg of body weight, per day, at least" x={1500} y={360}
        genislik={620} boyut={130} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "150 pound")} metin={b.satirlar[0]} x={1500} y={430} boyut={112} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "adult")} metin="adult" x={1500} y={498} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "70 to 80")} vurgu={b.vurgu!} not={b.not} x={1500} y={580} genislik={560} boyut={130} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S43;
