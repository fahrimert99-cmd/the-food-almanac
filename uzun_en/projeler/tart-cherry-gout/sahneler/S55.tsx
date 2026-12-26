// Sahne 55 — keyfini çıkar, ilacını bırakma: üstte akış, görselde etiketler.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        {/* kâsenin üstündeki başıboş ince çizgiyi örter */}
        <div style={{ position: "absolute", left: 528, top: 228, width: 52, height: 84, transform: "rotate(30deg)",
          background: `radial-gradient(ellipse closest-side, ${kagit(1)} 0%, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "cherries")} capa={[470, 470]} konum={[190, 270]} metin="CHERRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "medicine")} capa={[1070, 760]} konum={[1080, 470]} metin="MEDICINE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "enjoy")} bitis={c[1].bas - 0.1} metin="ENJOY CHERRIES" x={960} y={160} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={960} y={160} boyut={34} adimlar={[
        { bas: K(1, "Keep"), metin: "KEEP YOUR MEDICINE", renk: RENK.yesil },
        { bas: K(1, "know your number"), metin: "KNOW YOUR NUMBER", renk: RENK.altin },
        { bas: K(1, "talk with"), metin: "TALK WITH CARE TEAM", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S55;
