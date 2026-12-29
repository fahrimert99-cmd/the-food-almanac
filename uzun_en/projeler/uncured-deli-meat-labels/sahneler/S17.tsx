import React from "react";
import { Etiket, INTER, ANTON, Kamera, kameraYolu, kelimeZamani, RENK, SP, eout, ilerle, pop, Liste, Baslik } from "../kutuphane";

const kart: React.CSSProperties = { position: "absolute", background: "#FCF8EC", borderRadius: 26,
  boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };
// Sahne 17 — paketi çevir, içindekiler listesine bak.
const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const a = eout(ilerle(t, K(1, "ingredients") - 0.1, 0.45));
  const [sc, al] = pop(t, K(1, "treat"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1790])}>
        <Etiket t={t} bas={K(1, "celery powder")} metin="CELERY" capa={[1545, 680]} konum={[1680, 900]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "turn")} metin="TURN IT OVER" x={60} y={130} boyut={88} renk={RENK.koyuYesil} />
      <div style={{ ...kart, left: 48, top: 205, width: 610, height: 300, opacity: a }}>
        <div style={{ padding: "18px 30px", fontSize: 26, letterSpacing: 4, color: RENK.altin }}>INGREDIENTS LIST</div>
      </div>
      <Liste t={t} x={76} y={275} aralik={72} boyut={32} isaret="nokta" genislik={580} ogeler={[
        { bas: K(1, "celery powder"), metin: "Celery powder" },
        { bas: K(1, "celery juice"), metin: "Celery juice" },
        { bas: K(1, "sea salt"), metin: "Sea salt + vegetable powder" },
      ]} />
      <div style={{ ...kart, left: 1350, top: 335, width: 510, padding: "16px 0 22px", textAlign: "center", opacity: al,
        transform: `scale(${sc})`, border: `4px solid ${RENK.mercan}` }}>
        <div style={{ fontSize: 30, letterSpacing: 3 }}>TREAT IT MUCH LIKE</div>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 76, lineHeight: 1.2, color: RENK.mercan }}>CURED MEAT</div>
      </div>
    </>
  );
};
export default S17;
