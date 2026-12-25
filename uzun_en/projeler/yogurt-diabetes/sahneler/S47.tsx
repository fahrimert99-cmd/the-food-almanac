import React from "react";
import { BaslikBlok, Etiket, INTER, ANTON, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sahne 47 — ipucu 3: üstüne ekleme, yerine koy (hamur işi, ekşi krema).
const Ipucu: React.FC<{ t: number; bas: number; no: number }> = ({ t, bas, no }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 56, top: 44, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center",
      gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "8px 8px 8px 28px", color: "#fff", fontFamily: INTER,
      fontWeight: 800, fontSize: 28, letterSpacing: 3 }}>
      TIP
      <span style={{ width: 52, height: 52, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 32, letterSpacing: 0 }}>{no}</span>
    </div>
  );
};

const Pul: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
      fontWeight: 800, fontSize: boyut, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(2, "sugary pastry")} capa={[1400, 660]} konum={[1640, 450]} metin="SUGARY PASTRY" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(2, "sour cream")} capa={[890, 420]} konum={[310, 500]} metin="SOUR CREAM" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Ipucu t={t} bas={0.05} no={3} />
      <BaslikBlok t={t} bas={K(1, "replace")} satirlar={["SWAP IT,", "DON'T STACK IT"]} x={80} y={180} boyut={72} />
      <Pul t={t} bas={K(2, "sugary pastry") + 0.5} x={1640} y={300} metin="→ YOGURT" renk={RENK.koyuYesil} />
      <Pul t={t} bas={K(2, "sour cream") + 0.5} x={310} y={590} metin="→ YOGURT" renk={RENK.koyuYesil} />
      <Pul t={t} bas={K(3, "total calories")} x={1500} y={130} metin="CALORIES IN CHECK" />
    </>
  );
};

export default S47;
