// Sahne 35 — taş geçirdiysen doktora sor; reçeteli sitratı limonlu suyla değiştirme.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit1 = K(1, "If you were") - 0.15, bit2 = K(2, "Diet advice") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        {/* görselin sağdaki keskin kenarı kâğıda yumuşakça karışır */}
        <div style={{ position: "absolute", left: 860, top: 0, width: 1060, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 100px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "potassium citrate")} bitis={bit2} capa={[300, 340]} konum={[640, 250]} metin="PRESCRIBED CITRATE" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "ask your doctor")} bitis={bit1} satirlar={s.meta.baslik?.satirlar ?? []} x={1430} y={300} boyut={140} hiza="orta" />
      <Not t={t} bas={K(0, "which type")} bitis={bit1} metin="Which type of stone was it?" x={1430} y={570} hiza="orta" genislik={800} boyut={42} agirlik={800} />
      <Not t={t} bas={K(0, "advice differs")} bitis={bit1} metin="Advice differs by type" x={1430} y={640} hiza="orta" genislik={800} />
      <BaslikBlok t={t} bas={K(1, "don't trade")} bitis={bit2} satirlar={["DON'T SWAP IT", "ON YOUR OWN"]} x={1430} y={360} boyut={110} hiza="orta"
        renkler={[RENK.mercan, RENK.lacivert]} />
      <Not t={t} bas={K(1, "lemon water")} bitis={bit2} metin="for lemon water" x={1430} y={580} hiza="orta" genislik={800} boyut={42} />
      <BaslikBlok t={t} bas={K(2, "Diet advice")} satirlar={["DIET ADVICE"]} x={1430} y={260} boyut={100} hiza="orta" />
      <Liste t={t} x={1070} y={390} aralik={130} boyut={40} isaret="nokta" ogeler={[
        { bas: K(2, "less salt"), metin: "May include less salt" },
        { bas: K(2, "calcium from food"), metin: "Calcium from food: usually not the enemy" },
      ]} />
    </>
  );
};

export default S35;
