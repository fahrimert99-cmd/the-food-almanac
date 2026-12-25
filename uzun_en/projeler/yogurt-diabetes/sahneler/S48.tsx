import React from "react";
import { BaslikBlok, Etiket, INTER, ANTON, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sahne 48 — ipucu 4: üstüne koyulanlar: lif katanlar ve tatlıya çevirenler.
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

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [20, 30, 1860], [40, 40, 1840])}>
        <Etiket t={t} bas={K(2, "Nuts")} capa={[470, 460]} konum={[230, 380]} metin="NUTS: FIBER" renk={RENK.koyuYesil} boyut={32} />
        <Etiket t={t} bas={K(2, "fruit")} capa={[1380, 470]} konum={[1660, 390]} metin="FRUIT: FIBER" renk={RENK.koyuYesil} boyut={32} />
        <Etiket t={t} bas={K(3, "Sweetened granola")} capa={[1560, 700]} konum={[1660, 590]} metin="SWEET GRANOLA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "honey")} capa={[1470, 940]} konum={[1750, 850]} metin="HONEY" renk={RENK.mercan} />
      </Kamera>
      <Ipucu t={t} bas={0.05} no={4} />
      <BaslikBlok t={t} bas={K(1, "Watch")} satirlar={["WATCH THE", "TOPPINGS"]} x={80} y={180} boyut={76} />
      <Pul t={t} bas={K(3, "candy pieces")} x={240} y={880} metin="CANDY PIECES" renk={RENK.mercan} />
      <Pul t={t} bas={K(3, "into dessert")} x={1540} y={200} metin="PLAIN CUP → DESSERT" renk={RENK.mercan} />
    </>
  );
};

export default S48;
