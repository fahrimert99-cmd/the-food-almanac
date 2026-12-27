// Sahne 3 — vaat: kap ve kavanoz üstünde kâğıt etiketler (görseldeki sahte yazıları da örter).
import React from "react";
import { ANTON, Baslik, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  // boş etiket baştan durur; yazı sözle birlikte gelir
  const etiket = (x: number, y: number, w: number, h: number, bas: number, metin: React.ReactNode, boyut: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`,
        borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box",
        boxShadow: "0 8px 20px rgba(48,40,34,0.2)" }}>
        <div style={{ transform: `scale(${sc})`, opacity: al, fontFamily: ANTON, fontSize: boyut, lineHeight: 1.15,
          textAlign: "center", color: RENK.lacivert }}>{metin}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {etiket(538, 650, 266, 228, K(0, "how much"), <>HOW<br />MUCH?</>, 70)}
        {etiket(1064, 420, 360, 320, K(0, "frozen"), <>FROZEN<br />COUNTS?</>, 80)}
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={70} y={120} boyut={32} renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(0, "what no")} metin="WHAT NO BERRY" x={64} y={225} boyut={90} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "can promise")} metin="CAN PROMISE" x={64} y={335} boyut={90} renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
