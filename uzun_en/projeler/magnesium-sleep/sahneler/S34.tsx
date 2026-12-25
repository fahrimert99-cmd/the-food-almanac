// Sahne 34 — kütüphane masası: NCCIH, araştırma az, uykusuzluk için kanıt yetersiz.
import React from "react";
import { Baslik, Etiket, Ikon, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKanit = K(0, "not enough");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(0, "very little research")} capa={[725, 505]} konum={[800, 330]} metin="VERY LITTLE RESEARCH" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "National Center")} />}
      <Not t={t} bas={K(0, "National Center")} metin="National Center for Complementary and Integrative Health" x={1220} y={150}
        boyut={34} genislik={620} renk={RENK.gri} />
      <Baslik t={t} bas={tKanit} metin="NOT ENOUGH" x={1216} y={390} boyut={128} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "rigorous evidence")} metin="EVIDENCE" x={1216} y={540} boyut={128} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "whether magnesium")} metin="to say whether magnesium works for insomnia" x={1220} y={650} boyut={40} genislik={600} />
      <Ikon t={t} bas={K(0, "insomnia")} ad="soru" x={1280} y={850} boyut={110} zemin={RENK.altin} />
    </>
  );
};

export default S34;
