// Sahne 19 — küre ve kivi sandığı: solda katılımcı sayısı ve üç grup.
import React from "react";
import { Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "184")} vurgu="184" not="ADULTS ENROLLED" x={360} y={150} genislik={400} boyut={130} />
      <Liste t={t} x={60} y={400} aralik={78} boyut={32} genislik={680} ogeler={[
        { bas: K(1, "healthy"), metin: "HEALTHY" },
        { bas: K(1, "ordinary"), metin: "CHRONIC CONSTIPATION", renk: RENK.altin },
        { bas: K(1, "irritable"), metin: "IBS WITH CONSTIPATION", renk: RENK.lacivert },
      ]} />
      <Not t={t} bas={K(2, "how each one")} metin="How did each group respond?" x={66} y={632} boyut={34} />
    </>
  );
};

export default S19;
