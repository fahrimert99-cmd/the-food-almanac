// Sahne 13 — 1.008 yetişkin, iki grup, katılımcı profili.
import React from "react";
import { Baslik, Hap, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bSayi = K(0, "1,008");
  const [sc, a] = pop(t, K(0, "two groups"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "randomly assigned")} metin="RANDOMLY ASSIGNED" x={1160} y={150} boyut={32} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={bSayi} metin={Number(sayac(t, bSayi, 1008, 0.9)).toLocaleString("en-US")} x={1154} y={300} boyut={190} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "adults")} metin="ADULTS" x={1160} y={450} boyut={96} renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 1160, top: 535, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%", display: "flex", gap: 20 }}>
        <Hap metin="GROUP 1" renk={RENK.yesil} boyut={30} />
        <Hap metin="GROUP 2" renk={RENK.altin} boyut={30} />
      </div>
      <Liste t={t} x={1160} y={650} boyut={36} aralik={82} isaret="nokta" genislik={700} ogeler={[
        { bas: K(1, "average age"), metin: "Average age about 50", renk: RENK.altin },
        { bas: K(1, "most were women"), metin: "Most were women", renk: RENK.altin },
        { bas: K(1, "larger waist"), metin: "All had a larger waist", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S13;
