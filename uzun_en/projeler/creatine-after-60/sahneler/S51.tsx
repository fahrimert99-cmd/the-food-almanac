// Sahne 51 — kuvvet antrenmanı
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tBasla = K(1, "Start"), tTer = K(2, "physical"), tIs = K(3, "most");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "strength")} bitis={tBasla} capa={[500, 850]} konum={[280, 620]} metin="STRENGTH TRAINING" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "strength")} satirlar={b.satirlar} x={1540} y={190} boyut={104} hiza="orta" />
      {/* hafta: 2 gün dolu, 3. gün isteğe bağlı */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const [sc, al] = pop(t, K(0, "two") + i * 0.05, 0.4);
        const dolu = i === 0 || i === 2 || (i === 4 && t >= K(0, "three"));
        return (
          <div key={i} style={{ position: "absolute", left: 1243 + i * 88, top: 430, width: 66, height: 66, borderRadius: "50%",
            transform: `scale(${sc})`, opacity: al * sol(t, tBasla - 0.1), border: `4px solid ${RENK.koyuYesil}`,
            background: dolu ? RENK.yesil : "#FCF8EC" }} />
        );
      })}
      <Not t={t} bas={K(0, "a week")} bitis={tBasla - 0.1} metin="days a week" x={1540} y={520} hiza="orta" genislik={600} agirlik={800} />
      <Not t={t} bas={tBasla} bitis={tIs - 0.1} metin="Start gently. Ask your doctor what's safe if you have:" x={1220} y={420} genislik={660}
        agirlik={800} />
      <Liste t={t} x={1220} y={540} aralik={84} boyut={36} genislik={660} isaret="nokta" ogeler={[
        { bas: K(1, "heart"), metin: "Heart trouble", bitis: tIs - 0.1 },
        { bas: K(1, "joint"), metin: "Joint problems", bitis: tIs - 0.1 },
        { bas: K(1, "balance"), metin: "Balance concerns", bitis: tIs - 0.1 },
      ]} />
      <VurguRozet t={t} bas={tTer} bitis={tIs - 0.1} vurgu="PHYSICAL THERAPIST" not="can help" x={1540} y={800} genislik={660} boyut={52}
        renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tIs} vurgu="MOST OF THE WORK" not="strength training, in the research" x={1540} y={450} genislik={660} boyut={66} />
      <Not t={t} bas={K(3, "with or without")} metin="With or without the powder" x={1540} y={650} hiza="orta" genislik={660} agirlik={800} />
    </>
  );
};

export default S51;
