// Sahne 35 — skorlar ortalamadır: olgunluk, tabaktakiler, kişiden kişiye; kapanışta "rough guide".
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 20, 1800])}>
        <Etiket t={t} bas={K(1, "ripeness")} capa={[640, 520]} konum={[230, 380]} metin="RIPENESS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "what else")} capa={[1240, 440]} konum={[1660, 300]} metin="REST OF PLATE" renk={RENK.altin} />
      </Kamera>
      {[
        { bas: K(1, "from person"), metin: "PERSON TO PERSON", x: 290, renk: RENK.mercan },
        { bas: K(2, "not a verdict"), metin: "NOT A VERDICT", x: 1650, renk: RENK.lacivert },
      ].map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 830, opacity: al, transform: `translateX(-50%) scale(${sc})`,
            whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${h.renk}`, borderRadius: 999, padding: "12px 30px",
            fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep }}>{h.metin}</div>
        );
      })}
      <Baslik t={t} bas={K(0, "averages") - 0.2} bitis={son} metin="SCORES ARE AVERAGES" x={960} y={104} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "rough guide")} metin="A ROUGH GUIDE" x={960} y={104} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S35;
