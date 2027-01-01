// Sahne 59 — neden belirsiz: asit kuramı zayıf, kafein etkisi küçük, başka alışkanlıklar.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "acid theory")} capa={[590, 730]} konum={[390, 500]} metin="ACID THEORY" renk={RENK.mercan} />
        <Not t={t} bas={K(1, "weak support")} metin="weak support" x={390} y={424} hiza="orta" boyut={32} agirlik={800} />
        <Etiket t={t} bas={K(1, "caffeine")} capa={[675, 900]} konum={[270, 770]} metin="CAFFEINE" renk={RENK.altin} />
        <Not t={t} bas={K(1, "small short-term")} metin="small, short-term effect" x={270} y={698} hiza="orta" boyut={28} agirlik={800} />
        <Etiket t={t} bas={K(1, "other habits")} capa={[1370, 640]} konum={[1580, 460]} metin="OTHER HABITS" renk={RENK.yesil} />
        <Not t={t} bas={K(1, "explain part")} metin="may explain part" x={1580} y={384} hiza="orta" boyut={32} agirlik={800} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cause")} satirlar={["CAUSE", "UNCLEAR"]} x={110} y={150} boyut={100} />
      <Ikon t={t} bas={K(0, "unclear")} ad="soru" x={560} y={205} zemin={RENK.altin} />
    </>
  );
};

export default S59;
