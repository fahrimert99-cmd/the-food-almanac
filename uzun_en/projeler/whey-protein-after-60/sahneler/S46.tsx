// Sahne 46 — levodopa ve yüksek protein: aralık için danış.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const kutular = [
    { bas: K(1, "weaken"), metin: "CAN WEAKEN ITS EFFECT", alt: "for some people", renk: RENK.mercan, y: 500 },
    { bas: K(2, "Don't cut"), metin: "DON'T CUT PROTEIN", alt: "on your own", renk: RENK.altin, y: 660 },
    { bas: K(3, "Ask your doctor"), metin: "ASK HOW TO SPACE THEM", alt: "doctor or pharmacist", renk: RENK.koyuYesil, y: 820 },
  ];
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Etiket t={t} bas={K(0, "levodopa")} capa={[330, 720]} konum={[270, 300]} metin="LEVODOPA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "high protein")} capa={[690, 340]} konum={[860, 110]} metin="HIGH PROTEIN DRINK" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "space")} capa={[790, 770]} konum={[780, 915]} metin="TIMING" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <div style={{ position: "absolute", left: 1470, top: 150, transform: "translate(-50%, -50%)", opacity: pop(t, K(0, "Parkinson's"), 0.5)[1] }}>
        <Hap metin="PARKINSON'S DISEASE" renk={RENK.altin} boyut={28} />
      </div>
      <BaslikBlok t={t} bas={K(0, "levodopa")} satirlar={b.satirlar} x={1470} y={260} boyut={100} hiza="orta" />
      {kutular.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        return (
          <div key={k.metin} style={{ position: "absolute", left: 1180, top: k.y, width: 580, boxSizing: "border-box", padding: "14px 16px",
            textAlign: "center", background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 24, opacity: al,
            transform: `scale(${sc})`, fontFamily: INTER, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontWeight: 800, fontSize: 34, color: k.renk }}>{k.metin}</div>
            <div style={{ fontWeight: 500, fontSize: 26, color: RENK.lacivert }}>{k.alt}</div>
          </div>
        );
      })}
    </>
  );
};

export default S46;
