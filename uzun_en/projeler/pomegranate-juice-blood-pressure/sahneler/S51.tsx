// Sahne 51 — Dört: evde ölçüm adımları sağdaki boş alanda.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(3, "upper arm cuff")} capa={[200, 420]} konum={[820, 250]} metin="UPPER ARM CUFF" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Four")} metin="STEP 4 OF 5" x={1210} y={150} boyut={28} font="inter" aralik={6} renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "Measure")} metin={b.satirlar[0]} x={1206} y={240} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "home")} metin={b.satirlar[1]} x={1206} y={350} boyut={100} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "Skip")} metin="30 MINUTES BEFORE, SKIP:" x={1210} y={440} boyut={28} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1210} y={495} aralik={66} boyut={30} genislik={660} isaret="carpi" ogeler={[
        { bas: K(2, "caffeine"), metin: "Caffeine", renk: RENK.mercan },
        { bas: K(2, "smoking"), metin: "Smoking", renk: RENK.mercan },
        { bas: K(2, "exercise"), metin: "Exercise", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1210} y={720} aralik={72} boyut={30} genislik={660} isaret="onay" ogeler={[
        { bas: K(2, "sit quietly"), metin: "Sit quietly for 5 minutes" },
        { bas: K(3, "upper arm cuff"), metin: "Upper arm cuff" },
        { bas: K(3, "two readings"), metin: "2 readings, 1 minute apart" },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "Measure")} />}
    </>
  );
};

export default S51;
