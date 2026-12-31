// Sahne 43: idrar söktürücü + meyan kökü -> potasyum düşer
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPill = K(0, "water pills"), tDiu = K(0, "diuretics"), tLose = K(0, "lose potassium");
  const tLic = K(1, "licorice"), tDrop = K(1, "drop it"), tLow = K(1, "dangerously low");
  const aG = eout(ilerle(t, tLose - 0.3, 0.5));
  // şematik seviye (sayı yok)
  const seviye = 0.82 - 0.36 * einout(ilerle(t, tLose, 1.0)) - 0.32 * einout(ilerle(t, tDrop, 1.2));
  const renk = t >= tDrop + 0.3 ? RENK.mercan : RENK.altin;
  const [sc, al] = pop(t, tLow, 0.5);
  const [dsc, dal] = pop(t, tDiu, 0.5);
  const H = 360;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1850])}>
        {/* kutudaki sahte yazıları örten yamalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={272} y1={461} x2={359} y2={429} stroke="#DBCDB4" strokeWidth={19} strokeLinecap="round" />
          <line x1={243} y1={476} x2={256} y2={471} stroke="#DBCDB4" strokeWidth={11} strokeLinecap="round" />
          <line x1={482} y1={590} x2={533} y2={566} stroke="#DDD2BC" strokeWidth={12} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={tPill} capa={[300, 520]} konum={[300, 260]} metin="WATER PILLS" renk={RENK.lacivert} />
        <Etiket t={t} bas={tLic} capa={[900, 760]} konum={[960, 600]} metin="LICORICE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tPill} satirlar={["WATER PILLS", "PLUS LICORICE"]} x={1560} y={190} boyut={84} hiza="orta" />
      <div style={{ position: "absolute", left: 1560, top: 340, transform: `translate(-50%,0) scale(${dsc})`, opacity: dal }}>
        <Hap metin="DIURETICS" renk={RENK.altin} />
      </div>
      <div style={{ position: "absolute", left: 1500, top: 440, width: 120, height: H, opacity: aG, border: `5px solid ${RENK.lacivert}`,
        borderRadius: 22, background: "#FCF8EC", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${seviye * 100}%`, background: renk }} />
      </div>
      <div style={{ position: "absolute", left: 1560, top: 816, transform: "translateX(-50%)", opacity: aG, textAlign: "center",
        whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 32, letterSpacing: 3 }}>POTASSIUM</div>
        <div style={{ fontSize: 20, color: RENK.gri, letterSpacing: 2 }}>ILLUSTRATIVE</div>
      </div>
      <div style={{ position: "absolute", left: 1760, top: 700, transform: `translate(-50%,0) scale(${sc})`, opacity: al, textAlign: "center",
        fontFamily: ANTON, fontSize: 58, lineHeight: 1.1, color: RENK.mercan }}>TOO<br />LOW</div>
    </>
  );
};

export default S43;
