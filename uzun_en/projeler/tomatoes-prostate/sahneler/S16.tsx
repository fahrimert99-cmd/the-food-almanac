// Sahne 16 — karıştırıcı etkenler: sos yiyenler başka yönlerden de farklı olabilir.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[2].bas - 0.35;
  const haplar = [
    { bas: K(1, "adjust for"), metin: "ADJUSTED FOR SOME", renk: RENK.yesil },
    { bas: K(1, "never all"), metin: "NEVER ALL OF IT", renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "Tomato sauce")} capa={[1440, 270]} konum={[1670, 360]} metin="TOMATOES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "whole diet")} capa={[1370, 140]} konum={[1670, 210]} metin="WHOLE DIET" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "health habits")} capa={[520, 740]} konum={[310, 500]} metin="HEALTH HABITS" renk={RENK.altin} />
      </Kamera>
      {haplar.map((h, i) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 70, top: 200 + i * 86, opacity: al * (t < bitis ? 1 : Math.max(0, 1 - (t - bitis) / 0.35)),
            transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
            <Hap metin={h.metin} renk={h.renk} boyut={30} />
          </div>
        );
      })}
      <BaslikBlok t={t} bas={K(2, "a clue")} satirlar={["A CLUE,"]} x={70} y={190} boyut={104} renkler={[RENK.koyuYesil]} />
      <BaslikBlok t={t} bas={K(2, "not a settled")} satirlar={["NOT AN ANSWER"]} x={70} y={310} boyut={84} renkler={[RENK.lacivert]} />
    </>
  );
};

export default S16;
