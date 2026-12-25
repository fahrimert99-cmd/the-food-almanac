// Sahne 38 — terazi: boyut, doğal şeker, potasyum; net bir kazanan yok.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kutu = (bas: number, x: number, deger: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return al > 0 ? (
      <div style={{ position: "absolute", left: x, top: 750, width: 340, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        textAlign: "center", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "6px 0 12px" }}>
        <div style={{ fontFamily: ANTON, fontSize: 84, lineHeight: 1.1, color: renk }}>{deger}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>natural sugar</div>
      </div>
    ) : null;
  };
  const [sn, an] = pop(t, K(2, "Neither"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "smaller")} bitis={K(1, "less potassium") - 0.2} metin="SMALLER" capa={[420, 440]} renk={RENK.koyuYesil} konum={[240, 170]} />
        <Etiket t={t} bas={K(1, "less potassium")} metin="LESS POTASSIUM" capa={[520, 510]} renk={RENK.koyuYesil} konum={[260, 170]} />
      </Kamera>
      {kutu(K(0, "7 grams"), 430, "≈ 7 g", RENK.mercan)}
      {kutu(K(0, "1."), 1490, "1 g", RENK.lacivert)}
      <div style={{ position: "absolute", left: 960, top: 800, transform: `translate(-50%,0) scale(${sn})`, opacity: an, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 40px", fontFamily: ANTON, fontSize: 58,
        boxShadow: "0 10px 26px rgba(48,40,34,0.25)" }}>NO CLEAR WINNER</div>
    </>
  );
};

export default S38;
