// Sahne 55 — alışkanlık ve kaygılar; yatak uyku için.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t2 = K(1, "A sleep tip");
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(0, "bed mainly")} capa={[760, 720]} konum={[1180, 900]} metin="BED = SLEEP" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "It works")} satirlar={b.satirlar} x={1500} y={160} boyut={130} hiza="orta" />
      <Liste t={t} x={1180} y={400} aralik={104} boyut={38} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "habits"), metin: "Habits", renk: RENK.altin, bitis: t2 },
        { bas: K(0, "worries"), metin: "Worries", renk: RENK.altin, bitis: t2 },
        { bas: K(0, "limiting"), metin: "Less time awake in bed", bitis: t2 },
        { bas: K(0, "using the bed"), metin: "Bed mainly for sleep", bitis: t2 },
      ]} />
      <VurguRozet t={t} bas={K(1, "tip sheet")} vurgu="TIP SHEET" not="alone isn't enough" x={1500} y={450} genislik={500} boyut={96} renk={RENK.mercan} />
    </>
  );
};

export default S55;
