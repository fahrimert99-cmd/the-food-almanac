// Sahne 58 — miktar ve seçim: sade, şekere bak, protein için Greek.
import React from "react";
import { ANTON, AltSis, INTER, Kamera, RENK, SP, VurguRozet, Baslik, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(0, "modest"), tKupa = K(0, "around 2 cups"), tFda = K(0, "FDA wording");
  const son = K(1, "Choose") - 0.05;
  const secim = [
    { bas: K(1, "plain"), x: 450, ust: "WHEN YOU CAN", ad: "PLAIN" },
    { bas: K(1, "check added sugars"), x: 960, ust: "CHECK", ad: "ADDED SUGARS" },
    { bas: K(1, "pick Greek"), x: 1470, ust: "FOR MORE PROTEIN", ad: "GREEK" },
  ];
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])} />
      <AltSis a={0.6} />
      <Baslik t={t} bas={tAz} bitis={son} metin="MODEST AMOUNTS" x={960} y={140} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={tKupa} bitis={son} vurgu="≈ 2 CUPS" not="a week" x={960} y={200} genislik={440} />
      <div style={{ opacity: sol(t, son) }}>
        <Baslik t={t} bas={tFda} metin="FDA WORDING" x={1420} y={300} boyut={32} renk={RENK.gri} hiza="orta" font="inter" aralik={4} />
      </div>
      {secim.map((k, i) => {
        const [sc, a] = pop(t, k.bas, 0.55);
        if (a <= 0) return null;
        return (
          <div key={k.ad} style={{ position: "absolute", left: k.x, top: 170, width: 450, marginLeft: -225, opacity: a,
            transform: `scale(${sc})`, textAlign: "center", background: "#FCF8EC", borderRadius: 26, padding: "18px 10px 22px",
            border: `4px solid ${i === 1 ? RENK.altin : RENK.yesil}`, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: RENK.lacivert }}>{k.ust}</div>
            <div style={{ fontFamily: ANTON, fontSize: 62, lineHeight: 1.2, whiteSpace: "nowrap",
              color: i === 1 ? RENK.altin : RENK.koyuYesil }}>{k.ad}</div>
          </div>
        );
      })}
    </>
  );
};

export default S58;
