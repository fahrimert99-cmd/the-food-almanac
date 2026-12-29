// Sahne 46.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, ANTON, pop, Baslik, Not, AltSis } from "../kutuphane";

// adım numarası rozeti
const Adim: React.FC<{ t: number; n: number; x: number; y: number }> = ({ t, n, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 96, height: 96, borderRadius: "50%", background: RENK.altin, color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, transform: `scale(${sc})`,
      opacity: al, border: `4px solid ${RENK.kagitAcik}`, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{n}</div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* masa sola kaydırılmaz; başlık üstteki boş kâğıtta */}
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])}>
        <Etiket t={t} bas={K(2, "your doctor")} bitis={K(3, "There may") - 0.2} capa={[680, 565]} konum={[300, 300]} metin="YOUR DOCTOR" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "these foods")} capa={[1270, 390]} konum={[1660, 300]} metin="STILL AVOID?" renk={RENK.mercan} />
      </Kamera>
      <AltSis a={0.7} />
      <Adim t={t} n={1} x={60} y={44} />
      <Baslik t={t} bas={K(1, "Ask first")} metin="ASK FIRST" x={184} y={94} boyut={88} renk={RENK.koyuYesil} />
      {[
        { bas: K(3, "reason particular"), metin: "A REASON SPECIFIC TO YOU", renk: RENK.yesil },
        { bas: K(3, "advice"), metin: "OR SIMPLY OLD ADVICE", renk: RENK.altin },
      ].map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.metin} style={{ position: "absolute", left: 56, top: 790 + i * 78, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
            <Hap metin={o.metin} renk={o.renk} boyut={28} />
          </div>
        );
      })}
    </>
  );
};

export default S46;
