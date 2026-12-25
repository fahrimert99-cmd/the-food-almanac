// Sahne 25 — üçüncü, çok küçük çalışma: 12 kişi, derin uyku ≈16,5 dk (magnezyum) vs ≈10 dk (plasebo).
import React from "react";
import { Baslik, CubukGrafik, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGrafik = K(3, "Deep sleep");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "brain wave")} capa={[720, 560]} konum={[560, 190]} renk={RENK.koyuYesil} metin="BRAIN WAVES" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "tiny")} metin="A TINY STUDY" x={1470} y={170} boyut={40} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={K(1, "deep sleep")} metin="DEEP SLEEP" x={1470} y={270} boyut={116} renk={RENK.koyuYesil} hiza="orta" />
      <Liste t={t} x={1150} y={420} aralik={104} boyut={40} isaret="nokta" genislik={720} ogeler={[
        { bas: K(0, "12 people"), metin: "12 people", bitis: tGrafik - 0.3 },
        { bas: K(0, "60 to 80"), metin: "Aged 60 to 80, Germany", bitis: tGrafik - 0.3 },
        { bas: K(1, "a few more minutes"), metin: "A few more minutes", bitis: tGrafik - 0.3 },
        { bas: K(2, "20 days"), metin: "Both tried, 20 days each", bitis: tGrafik - 0.3 },
      ]} />
      {t > tGrafik - 0.3 && (
        <CubukGrafik t={t} bas={tGrafik} x={1140} y={490} w={680} h={350} maks={23} birimEtiketi="average minutes of deep sleep" cubuklar={[
          { etiket: "Magnesium", deger: 16.5, metin: "≈16.5", renk: RENK.koyuYesil, bas: K(3, "16 and a half") },
          { etiket: "Placebo", deger: 10, metin: "≈10", renk: RENK.gri, bas: K(3, "10 on") },
        ]} />
      )}
    </>
  );
};

export default S25;
