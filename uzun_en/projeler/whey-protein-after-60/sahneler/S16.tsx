import React from "react";
import { BaslikBlok, Etiket, Img, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, staticFile } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yok = K(1, "no group");
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        {/* sert görsel kenarı ve bardaktaki sahte yazı */}
        <div style={{ position: "absolute", left: 1058, top: 0, width: 862, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, #F8F5EC 36px, #F8F5EC 100%)` }} />
        {/* bardağın hemen altındaki temiz dokuyu yazının üstüne kaydır */}
        <Img src={staticFile("img/tam/16.jpg")} style={{ position: "absolute", left: 0, top: -30, width: 1920, height: 1080,
          clipPath: "ellipse(38px 15px at 936px 739px)" }} />
        <Etiket t={t} bas={K(0, "whey")} capa={[915, 775]} konum={[740, 885]} renk={RENK.koyuYesil} metin="WHEY" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "heavy")} satirlar={s.meta.baslik!.satirlar} x={1500} y={190} boyut={110} hiza="orta" />
      <Liste t={t} x={1210} y={470} boyut={40} isaret="onay" genislik={660} ogeler={[
        { bas: K(0, "thigh"), metin: "THIGH MUSCLE", bitis: yok - 0.2 },
        { bas: K(0, "knee"), metin: "KNEE STRENGTH", bitis: yok - 0.2 },
      ]} />
      <Not t={t} bas={K(0, "compared")} bitis={yok - 0.2} metin="compared with whey alone" x={1500} y={680} hiza="orta" genislik={700} />
      <Liste t={t} x={1210} y={470} boyut={36} isaret="carpi" genislik={680} ogeler={[
        { bas: yok, metin: "NO HEAVY-ONLY GROUP", renk: RENK.mercan },
        { bas: K(1, "how much"), metin: "SHAKE'S SHARE: UNKNOWN", renk: RENK.mercan },
      ]} />
    </>
  );
};
export default S16;
