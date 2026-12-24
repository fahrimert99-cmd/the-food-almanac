// Sahne 26 — tabak solda, LDL ve trigliserit sonuçları sağda.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "average American diet")} metin="vs. an average American diet" x={1600} y={120} hiza="orta" genislik={560} />
      <Baslik t={t} bas={K(0, "LDL cholesterol")} metin="LDL" x={1600} y={240} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "14 percent")} vurgu="–14%" not="three high unsaturated fat diets combined" x={1600} y={310}
        genislik={460} boyut={120} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "triglycerides")} metin="TRIGLYCERIDES" x={1600} y={640} boyut={68} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "13 percent")} vurgu="–13%" x={1600} y={700} genislik={460} boyut={120} />
    </>
  );
};

export default S26;
