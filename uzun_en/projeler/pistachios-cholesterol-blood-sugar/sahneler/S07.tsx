// Sahne 7 — yağ türü: çoğu doymamış; tereyağıyla karşılaştırma.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Ikon, Kamera, INTER, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const te = K(0, "heart experts"), td = K(0, "saturated fat in");
  const kart = (bas: number, y: number, renk: string, ust: string, alt: string) => {
    const p = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 1140, top: y, width: 680, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "18px 24px 18px 130px", boxSizing: "border-box",
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontSize: 34, color: renk }}>{ust}</div>
        <div style={{ fontSize: 28 }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "butter")} capa={[880, 640]} konum={[960, 860]} metin="BUTTER" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "unsaturated") - 0.18} satirlar={b.satirlar} x={1480} y={200} boyut={110} hiza="orta" />
      {kart(te, 460, RENK.yesil, "UNSATURATED", "generally preferred")}
      <Ikon t={t} bas={te + 0.2} ad="onay" x={1205} y={515} boyut={84} />
      {kart(td, 640, RENK.mercan, "SATURATED", "butter or fatty meat")}
      <Ikon t={t} bas={td + 0.2} ad="uyari" x={1205} y={695} boyut={84} zemin={RENK.mercan} />
    </>
  );
};

export default S07;
