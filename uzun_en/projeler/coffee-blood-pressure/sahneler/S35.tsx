// Sahne 35 — Japon kohortu: 18.000+ yetişkin, 40–79 yaş, ~19 yıl; kalp hastalığı/inme dışarıda.
import React from "react";
import { KaynakEtiketi, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(1, "People");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "18,000")} vurgu="18,000+" not="adults" x={220} y={130} genislik={340} boyut={80} bitis={iki - 0.2} />
      <VurguRozet t={t} bas={K(0, "40")} vurgu="40–79" not="years old" x={1700} y={130} genislik={320} boyut={80} bitis={iki - 0.2} />
      <VurguRozet t={t} bas={K(0, "19")} vurgu="≈19" not="years of follow-up" x={1735} y={360} genislik={290} boyut={80}
        renk={RENK.koyuYesil} />
      <Not t={t} bas={iki} metin="LEFT OUT" x={56} y={130} boyut={40} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={56} y={195} aralik={66} boyut={32} isaret="carpi" genislik={560} ogeler={[
        { bas: K(1, "heart disease"), metin: "EARLIER HEART DISEASE", renk: RENK.mercan },
        { bas: K(1, "stroke"), metin: "EARLIER STROKE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S35;
