// Sahne 29 — insanlarda tablo: tutarlı bağlantı yok (NCI).
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1840])}>
        <Etiket t={t} bas={K(1, "acrylamide")} capa={[520, 750]} konum={[800, 900]} metin="ACRYLAMIDE IN FOOD" renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "National Cancer Institute")} />}
      <BaslikBlok t={t} bas={K(0, "people")} satirlar={["IN PEOPLE:"]} x={1590} y={300} boyut={104} hiza="orta" />
      <Not t={t} bas={K(1, "large studies")} metin="large studies" x={1590} y={410} hiza="orta" genislik={560} boyut={40} />
      <BaslikBlok t={t} bas={K(1, "no consistent")} satirlar={["NO CLEAR", "LINK"]} x={1590} y={540} boyut={104} hiza="orta"
        renkler={[RENK.koyuYesil, RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "any type")} metin="to any type of cancer" x={1590} y={740} hiza="orta" genislik={560} boyut={40} />
    </>
  );
};

export default S29;
