// Sahne 14 — çalışmanın sınırları.
import React from "react";
import { Baslik, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// takvimdeki sahte yazılar kâğıt/cam rengiyle örtülür: [x, y, genişlik, yükseklik, renk]
const YAMA: [number, number, number, number, string][] = [
  [590, 508, 80, 70, "245,245,236"], [590, 685, 40, 46, "245,245,236"],
  [800, 498, 84, 76, "221,234,228"], [1042, 732, 70, 190, "245,245,236"],
];

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        {YAMA.map(([x, y, w, h, r], i) => (
          <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h,
            background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(${r},1) 0%, rgba(${r},1) 70%, rgba(${r},0) 100%)` }} />
        ))}
      </Kamera>
      <Baslik t={t} bas={K(0, "small study")} metin="SMALL STUDY" x={1500} y={150} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Liste t={t} x={1215} y={235} boyut={32} aralik={84} isaret="carpi" genislik={660} ogeler={[
        { bas: K(1, "six weeks"), metin: "Only six weeks", renk: RENK.mercan, bitis: son },
        { bas: K(1, "only men"), metin: "Only men", renk: RENK.mercan, bitis: son },
        { bas: K(1, "physical activity"), metin: "Activity not measured well", renk: RENK.mercan, bitis: son },
      ]} />
      <Baslik t={t} bas={K(2, "can't settle")} metin="CAN'T SETTLE" x={1500} y={290} boyut={100} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(2, "the question")} metin="THE QUESTION" x={1500} y={405} boyut={100} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S14;
