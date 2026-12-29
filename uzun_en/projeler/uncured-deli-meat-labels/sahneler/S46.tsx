// Sahne 46 — kaplar solda; sağda buzdolabı ve dondurucu kartları (çekmece çizimi örtülü).
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, ust: string, deger: string, alt: string, y: number, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 1110, top: y, width: 720, opacity: a, transform: `translateY(${(1 - a) * 24}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "18px 0 22px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 110, lineHeight: 1.15, color: renk }}>{deger}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [30, 80, 1760])}>
        {/* çekmece çizimi dondurucuya benzemiyor: örtülür */}
        <div style={{ position: "absolute", left: 915, top: -80, width: 1200, height: 1240,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 36px)` }} />
        <Etiket t={t} bas={K(0, "cooked slices")} capa={[330, 640]} konum={[260, 390]} metin="COOKED SLICES" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={["KEEP OR FREEZE"]} x={1470} y={190} boyut={90} hiza="orta" renkler={[RENK.koyuYesil]} />
      {kart(K(0, "3 to 4"), "REFRIGERATOR", "3–4 DAYS", "cooked slices", 290, RENK.altin)}
      {kart(K(0, "freeze the rest"), "FREEZER", "THE REST", "in small lunch portions", 610, RENK.lacivert)}
    </>
  );
};

export default S46;
