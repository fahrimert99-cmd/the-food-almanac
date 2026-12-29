// Sahne 25 — yaşla hassasiyet: uyku, denge, koordinasyon, dikkat; 40 yaş ve 70 yaş.
import React from "react";
import { AdimAkisi, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [10, 10, 1900], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "sleepy effects")} bitis={bitis} capa={[640, 560]} konum={[260, 300]} metin="SLEEPINESS" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(0, "balance")} bitis={bitis} capa={[1450, 215]} konum={[1100, 110]} metin="BALANCE" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(0, "coordination")} bitis={bitis} capa={[1500, 780]} konum={[1600, 440]} metin="COORDINATION" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(0, "attention")} bitis={bitis} capa={[700, 190]} konum={[260, 110]} metin="ATTENTION" renk={RENK.mercan} boyut={34} />
      </Kamera>
      {t >= c[1].bas - 0.1 && (
        <AdimAkisi t={t} x={960} y={90} boyut={38} numarali={false}
          adimlar={[
            { bas: K(1, "harmless"), metin: "HARMLESS AT 40?", renk: RENK.yesil },
            { bas: K(1, "seventy"), metin: "MAYBE NOT AT 70", renk: RENK.mercan },
          ]} />
      )}
    </>
  );
};

export default S25;
