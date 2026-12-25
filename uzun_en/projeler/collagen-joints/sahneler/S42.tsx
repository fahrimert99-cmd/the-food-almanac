// Sahne 42 — önce egzersiz: solda malzemeler, sağda başlık ve liste.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPt = K(2, "physical");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1790])}>
        <Etiket t={t} bas={K(1, "Walking")} capa={[420, 700]} konum={[260, 900]} metin="WALKING" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "strength")} capa={[850, 790]} konum={[1100, 900]} metin="STRENGTH WORK" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Exercise")} satirlar={s.meta.baslik!.satirlar} x={1480} y={220} boyut={112} hiza="orta" />
      <Liste t={t} x={1180} y={480} aralik={92} boyut={38} isaret="onay" genislik={660} ogeler={[
        { bas: K(1, "ease"), metin: "Can ease knee pain", bitis: tPt - 0.3 },
        { bas: K(1, "improve"), metin: "Can improve function", bitis: tPt - 0.3 },
      ]} />
      <Not t={t} bas={K(2, "unsure")} metin="Unsure where to begin?" x={1480} y={490} hiza="orta" boyut={40} genislik={700} />
      <Liste t={t} x={1200} y={590} boyut={40} isaret="nokta" genislik={660} ogeler={[
        { bas: tPt, metin: "A physical therapist" },
        { bas: K(2, "safely"), metin: "Help to start safely" },
      ]} />
    </>
  );
};

export default S42;
