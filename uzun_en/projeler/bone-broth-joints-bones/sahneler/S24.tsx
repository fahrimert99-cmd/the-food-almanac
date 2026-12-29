// Sahne 24 — kolajen takviyesi: ölçülü doz; 2023 analizi (4 deneme, 507 kişi, diz).
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas - 0.2, t3 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "collagen")} bitis={t3} capa={[1210, 690]} konum={[1140, 100]} metin="COLLAGEN SUPPLEMENT" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "knee")} capa={[690, 440]} konum={[360, 900]} metin="KNEE OSTEOARTHRITIS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "collagen")} bitis={t2} satirlar={["COLLAGEN,", "NOT BROTH"]} x={70} y={380} boyut={84} />
      <VurguRozet t={t} bas={K(1, "10 grams")} bitis={t3} vurgu="10 g" not="a day, for three months" x={270} y={380} genislik={420} />
      <Not t={t} bas={K(1, "measured")} bitis={t3} metin="MEASURED DOSES" x={270} y={300} hiza="orta" agirlik={800} genislik={440} />
      {t > t3 && <KaynakEtiketi t={t} bas={c[2].bas} metin={s.meta.etiket!} />}
      <VurguRozet t={t} bas={K(2, "four trials")} vurgu="4" not="trials pooled" x={270} y={150} genislik={360} />
      <VurguRozet t={t} bas={K(2, "507")} vurgu="507" not="people" x={270} y={390} genislik={360} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "common wear")} metin="The common, wear-related arthritis" x={270} y={640} hiza="orta" genislik={420} boyut={32} agirlik={800} />
    </>
  );
};

export default S24;
