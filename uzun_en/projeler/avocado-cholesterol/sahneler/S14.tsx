// Sahne 14 — iki grup: günde bir avokado, ya da olağan beslenme.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, ANTON, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; renk: string; ust: string; alt: string }> = ({ t, bas, y, renk, ust, alt }) => {
  const [sc, a] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1150, top: y, width: 690, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "16px 30px 20px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 60, lineHeight: 1.2, color: renk }}>{ust}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{alt}</div>
    </div>
  );
};

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "large avocado")} capa={[470, 420]} konum={[830, 190]} metin="AVOCADO GROUP" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "other group")} capa={[850, 760]} konum={[900, 940 - 40]} metin="USUAL DIET GROUP" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "One group")} satirlar={s.meta.baslik!.satirlar} x={1150} y={220} boyut={112} />
      <Kart t={t} bas={K(0, "every day")} y={480} renk={RENK.koyuYesil} ust="1 A DAY" alt="One large avocado, six months" />
      <Kart t={t} bas={K(1, "no more than two")} y={700} renk={RENK.altin} ust="2 OR FEWER" alt="Avocados a month, usual diet" />
    </>
  );
};

export default S14;
