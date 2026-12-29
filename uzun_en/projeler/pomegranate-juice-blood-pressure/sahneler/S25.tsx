// Sahne 25 — meyve suyu ilaç değil; tek küçük çalışma, sonraki deneme değişim görmedi.
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(2, "later trial");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1780])} />
      <BaslikBlok t={t} bas={K(0, "juice")} satirlar={["NOT A", "MEDICINE"]} x={1545} y={330} boyut={120} hiza="orta" bitis={K(1, "A change")} />
      <Liste t={t} x={1275} y={240} boyut={36} genislik={620} isaret="nokta" aralik={90} ogeler={[
        { bas: K(1, "one enzyme"), metin: "ONE ENZYME", renk: RENK.altin, bitis: gec - 0.1 },
        { bas: K(1, "one small study"), metin: "ONE SMALL STUDY", renk: RENK.altin, bitis: gec - 0.1 },
        { bas: K(1, "how much"), metin: "HOW MUCH FOR YOU?", renk: RENK.mercan, bitis: gec - 0.1 },
      ]} />
      <BaslikBlok t={t} bas={gec} satirlar={["LATER TRIAL"]} x={1545} y={320} boyut={84} hiza="orta" />
      <BaslikBlok t={t} bas={K(2, "no change")} satirlar={["NO CHANGE"]} x={1545} y={445} boyut={112} hiza="orta" renkler={[RENK.mercan]} />
    </>
  );
};

export default S25;
