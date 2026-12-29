// Sahne 29 — üç yıllık küçük çalışma: ilk yıldan sonra düşüş durdu.
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ust = K(1, "top number");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 15, 1855])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "three-year")} satirlar={["3-YEAR STUDY"]} x={1500} y={190} boyut={90} hiza="orta" bitis={ust - 0.2} />
      <Not t={t} bas={K(0, "narrowed neck")} metin="narrowed neck arteries" x={1500} y={260} hiza="orta" boyut={38} genislik={600} bitis={ust - 0.2} />
      <Not t={t} bas={ust} metin="TOP NUMBER" x={1500} y={125} hiza="orta" boyut={32} agirlik={800} genislik={600} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "fell")} satirlar={["YEAR 1: FELL"]} x={1500} y={220} boyut={72} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "dropped")} satirlar={["THEN NO FURTHER"]} x={1500} y={310} boyut={60} hiza="orta" renkler={[RENK.mercan]} />
      <VurguRozet t={t} bas={K(2, "10 patients")} vurgu="10" not="patients drank juice" x={1765} y={500} boyut={130} genislik={230} renk={RENK.mercan} />
    </>
  );
};

export default S29;
