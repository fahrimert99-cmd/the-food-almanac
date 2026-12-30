// Sahne 49 — tansiyon, kalp yetmezliği, tuz kısıtı.
import React from "react";
import { Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSec = K(0, "choose");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1830])}>
        <Etiket t={t} bas={K(0, "low sodium")} capa={[1330, 700]} konum={[1640, 860]} metin="LOW SODIUM TUB" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "smaller serving")} capa={[1150, 450]} konum={[1640, 320]} metin="SMALLER SERVING" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={60} y={130} aralik={72} boyut={32} genislik={520} isaret="nokta" ogeler={[
        { bas: K(0, "high blood pressure"), metin: "HIGH BLOOD PRESSURE", renk: RENK.mercan },
        { bas: K(0, "heart failure"), metin: "HEART FAILURE", renk: RENK.mercan },
        { bas: K(0, "cut salt"), metin: "TOLD TO CUT SALT", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={tSec} metin="Then choose:" x={1640} y={760} hiza="orta" genislik={500} boyut={36} agirlik={800} />
    </>
  );
};

export default S49;
