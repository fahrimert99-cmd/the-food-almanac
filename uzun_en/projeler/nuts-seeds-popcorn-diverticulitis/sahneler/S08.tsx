// Sahne 8 — alevlenme belirtileri (sol sütun), sonra "tetikleyici" sorusu.
import React from "react";
import { BaslikBlok, INTER, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.35;
  return (
    <>
      {/* görsel sağa kaydırılır; soldaki boşluk liste için */}
      <Kamera gorsel="tam/08" sinirla={false} pencere={kameraYolu(t, s.sure, [-270, 0, 1920], [-245, 14, 1870])} />
      <Not t={t} bas={K(0, "when it does happen")} bitis={cikis} metin="DIVERTICULITIS" x={70} y={210} boyut={40} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={70} y={300} aralik={100} boyut={36} isaret="nokta" genislik={520} ogeler={[
        { bas: K(0, "sudden pain"), metin: "SUDDEN PAIN", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "lower left side"), metin: "LOWER LEFT SIDE", renk: RENK.mercan, bitis: cikis },
        { bas: K(0, "fever"), metin: "FEVER", renk: RENK.altin, bitis: cikis },
        { bas: K(0, "nausea"), metin: "NAUSEA", renk: RENK.altin, bitis: cikis },
        { bas: K(0, "change in bowel"), metin: "BOWEL CHANGES", renk: RENK.altin, bitis: cikis },
      ]} />
      <Not t={t} bas={K(1, "avoid")} metin="People want to avoid:" x={70} y={300} boyut={32} agirlik={600} />
      <BaslikBlok t={t} bas={K(1, "set it off") - 0.45} satirlar={["WHAT MIGHT", "SET IT OFF?"]} x={66} y={420} boyut={96} />
    </>
  );
};

export default S08;
