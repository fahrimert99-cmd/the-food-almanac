// Sahne 37 — tekrar tekrar ısıtılan yağ ile tavadaki taze yağ.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "which one expert"), 0.6);
  const [sc2, al2] = pop(t, K(1, "not an issue"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "again and again")} capa={[470, 440]} konum={[360, 130]} metin="HEATED AGAIN AND AGAIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "fresh oil")} capa={[890, 830]} konum={[1360, 880]} metin="FRESH OIL IN YOUR PAN" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "oil heated")} satirlar={s.meta.baslik!.satirlar} x={1860} y={220} boyut={100} hiza="sag" />
      <div style={{ position: "absolute", left: 1270, top: 430, width: 590, boxSizing: "border-box", opacity: al, transform: `scale(${sc})`,
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "26px 34px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 30, lineHeight: 1.35 }}>One expert, quoted by<br />Harvard’s public health school</div>
        <div style={{ marginTop: 18, opacity: al2, transform: `scale(${sc2})`, fontWeight: 800, fontSize: 40, whiteSpace: "nowrap", color: RENK.koyuYesil }}>
          Fresh oil: “not an issue”
        </div>
      </div>
    </>
  );
};

export default S37;
