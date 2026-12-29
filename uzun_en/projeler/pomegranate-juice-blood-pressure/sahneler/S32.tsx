// Sahne 32 — NCCIH'in temkinli görüşü: solda lamba/kitap/nar, sağdaki boş kâğıtta yazılar.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1780])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "National Center")} />}
      <Not t={t} bas={K(0, "Government")} metin="Government scientists" x={1400} y={210} hiza="orta" genislik={800} boyut={46} agirlik={800} />
      <Not t={t} bas={K(0, "cautious")} metin="a cautious line" x={1400} y={280} hiza="orta" genislik={800} boyut={38} bitis={K(1, "National") - 0.1} />
      <Not t={t} bas={K(1, "Complementary")} metin="National Center for Complementary and Integrative Health" x={1400} y={285}
        hiza="orta" genislik={720} boyut={34} />
      <BaslikBlok t={t} bas={K(1, "may help")} satirlar={s.meta.baslik!.satirlar} x={1400} y={520} boyut={160} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "lower blood pressure")} metin="lower blood pressure" x={1400} y={630} hiza="orta" genislik={700} boyut={40} />
      <VurguRozet t={t} bas={K(1, "more research")} vurgu="MORE RESEARCH" not="is needed" x={1400} y={740} genislik={600} boyut={66} />
    </>
  );
};

export default S32;
