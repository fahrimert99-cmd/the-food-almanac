// Sahne 48 — kolay değişim: günlük bir kola yerine süt ya da zenginleştirilmiş soya sütü.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "carton"), metin: "CHECK THE CARTON", renk: RENK.altin, y: 560 },
    { bas: K(2, "fortified soy"), metin: "FORTIFIED SOY COUNTS", renk: RENK.yesil, y: 670 },
  ];
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        {/* sağdaki kâğıt tonu dikişi yumuşatılır */}
        <div style={{ position: "absolute", left: 1105, top: 0, width: 900, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 90px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "daily cola")} capa={[950, 560]} konum={[1270, 440]} metin="DAILY COLA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "glass of milk")} capa={[540, 360]} konum={[230, 250]} metin="MILK OR SOY MILK" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "swap")} satirlar={s.meta.baslik?.satirlar ?? []} x={1560} y={170} boyut={112} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 1540, top: h.y, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
            <Hap metin={h.metin} renk={h.renk} boyut={34} />
          </div>
        );
      })}
    </>
  );
};

export default S48;
