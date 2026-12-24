// Sahne 22 — net bağlantı yok ≠ zararlı: yalnızca fayda gösterilemedi.
import React from "react";
import { BaslikBlok, Etiket, INTER, IkonYol, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(1, "does not mean"), 0.5);
  const [s2, a2] = pop(t, K(2, "could not show"), 0.5);
  const satir: React.CSSProperties = { position: "absolute", left: 1290, width: 580, boxSizing: "border-box", display: "flex",
    alignItems: "center", gap: 24, background: "#FCF8EC", borderRadius: 26, padding: "24px 30px", fontFamily: INTER, fontWeight: 800,
    fontSize: 34, lineHeight: 1.3, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" };
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1810])}>
        <Etiket t={t} bas={K(1, "peanut butter")} capa={[420, 380]} konum={[260, 135]} metin="PEANUT BUTTER" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "something")} satirlar={s.meta.baslik?.satirlar ?? ["NO LINK IS", "NOT HARM"]} x={1540} y={230}
        boyut={124} hiza="orta" />
      <div style={{ ...satir, top: 500, border: `4px solid ${RENK.yesil}`, opacity: a1, transform: `scale(${s1})` }}>
        <IkonYol ad="carpi" boyut={64} renk={RENK.mercan} />
        <div>No clear link<br />≠ harms the heart</div>
      </div>
      <div style={{ ...satir, top: 700, border: `4px solid ${RENK.altin}`, opacity: a2, transform: `scale(${s2})` }}>
        <IkonYol ad="soru" boyut={64} renk={RENK.altin} />
        <div>These studies could not<br />show a benefit</div>
      </div>
    </>
  );
};

export default S22;
