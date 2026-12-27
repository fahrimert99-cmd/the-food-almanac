// Sahne 16 — asıl soru kolesterol değil, iç organ çevresindeki karın yağıydı.
import React from "react";
import { BaslikBlok, Hap, Ikon, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bKol = K(0, "cholesterol");
  const [sc, a] = pop(t, K(1, "MRI"), 0.5);
  const bBaslik = K(1, "would shrink");
  const [ks, ka] = pop(t, bKol - 0.05, 0.5);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1780])}>
        {/* sağdaki kâğıt tonu dikişi örtülür */}
        <div style={{ position: "absolute", left: 930, top: 0, width: 990, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 45px, ${kagit(1)} 100%)` }} />
      </Kamera>
      <Not t={t} bas={K(0, "main question")} metin="THE MAIN QUESTION" x={1130} y={150} boyut={34} agirlik={800} renk={RENK.altin} />
      <div style={{ position: "absolute", left: 1130, top: 230, opacity: ka * sol(t, bBaslik - 0.3), transform: `scale(${ks})`, transformOrigin: "0 50%" }}>
        <Hap metin="NOT CHOLESTEROL" renk={RENK.mercan} boyut={40} />
      </div>
      <Ikon t={t} bas={bKol + 0.25} ad="carpi" x={1700} y={270} boyut={76} zemin={RENK.mercan} bitis={bBaslik - 0.3} />
      <BaslikBlok t={t} bas={bBaslik} satirlar={s.meta.baslik!.satirlar} x={1126} y={290} boyut={120} />
      <Not t={t} bas={K(1, "visceral fat")} metin="Visceral fat" x={1130} y={530} boyut={50} agirlik={800} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "deeper belly fat")} metin="The deeper belly fat" x={1130} y={610} boyut={40} />
      <Not t={t} bas={K(1, "surrounds")} metin="that surrounds the organs" x={1130} y={668} boyut={40} />
      <div style={{ position: "absolute", left: 1130, top: 780, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="MEASURED WITH MRI" renk={RENK.altin} boyut={36} />
      </div>
    </>
  );
};

export default S16;
