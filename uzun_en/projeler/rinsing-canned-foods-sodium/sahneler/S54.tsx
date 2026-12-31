// Sahne 54 — üç kutu, üç farklı ifade. Boş bantlar baştan durur (3. kutudaki yansımaları örter), yazı söylenince gelir.
import React from "react";
import { Baslik, Kamera, INTER, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const KUTULAR = [
  { ifade: "No salt added", satirlar: ["NO SALT", "ADDED"], x: 535, renk: RENK.koyuYesil },
  { ifade: "reduced sodium", satirlar: ["REDUCED", "SODIUM"], x: 970, renk: RENK.altin },
  { ifade: "low sodium", satirlar: ["LOW", "SODIUM"], x: 1373, renk: RENK.lacivert },
];

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tArka = K(1, "number");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        {KUTULAR.map((k) => {
          const [sc, al] = pop(t, K(0, k.ifade), 0.45);
          return (
            <div key={k.ifade} style={{ position: "absolute", left: k.x - 180, top: 430, width: 360, height: 350, background: "#FCF8EC", border: `5px solid ${k.renk}`, borderRadius: 18, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 54, lineHeight: 1.2, color: k.renk }}>
              {k.satirlar.map((m) => <span key={m} style={{ opacity: al, transform: `scale(${sc})` }}>{m}</span>)}
            </div>
          );
        })}
      </Kamera>
      <Baslik t={t} bas={K(0, "three different")} bitis={K(1, "The number") - 0.15} metin="3 DIFFERENT PROMISES" x={960} y={150}
        boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tArka} metin="CHECK THE NUMBER" x={960} y={115} boyut={92} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "back of the can")} metin="on the back of the can" x={960} y={205} boyut={40} renk={RENK.lacivert}
        hiza="orta" font="inter" />
    </>
  );
};

export default S54;
