// Sahne 12 — domates sosu: haftada 2+ porsiyon, yaklaşık %23 daha düşük risk.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "Two or more"), t3 = K(2, "The overall") - 0.2;
  const kart = (x: number, bas: number, buyuk: string, alt: string, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5)) * sol(t, t3);
    return (
      <div style={{ position: "absolute", left: x, top: 270, width: 300, opacity: a, transform: `translateY(${(1 - a) * 20}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "18px 0 22px", textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 110, lineHeight: "130px", color: renk }}>{buyuk}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [20, 12, 1870], [10, 40, 1780])}>
        {/* bozuk üst çatal: kâğıt yamasıyla örtülür, tabak kenarı yeniden çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <filter id="yumusak12" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
          <path d="M540 -20 L684 -20 L680 350 Q650 374 625 372 Q614 386 585 385 Q560 388 545 376 Z" fill="#F8F8F0" filter="url(#yumusak12)" />
          <path d="M534 290 Q610 283 692 288" fill="none" stroke="#2a2620" strokeWidth={2.6} />
        </svg>
        <Etiket t={t} bas={K(0, "Tomato sauce")} capa={[560, 560]} konum={[220, 210]} metin="TOMATO SAUCE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "stood out")} bitis={t2 - 0.3} satirlar={["SAUCE", "STOOD OUT"]} x={1540} y={400} boyut={130} hiza="orta" />
      {kart(1240, t2, "2+", "servings a week", RENK.koyuYesil)}
      {kart(1570, K(1, "less than"), "<1", "a month", RENK.gri)}
      <VurguRozet t={t} bas={K(1, "23 percent")} bitis={t3} vurgu="–23%" not="lower risk" x={1560} y={550} genislik={420} boyut={130} />
      <Not t={t} bas={t3 + 0.3} metin="THE PATTERN HELD" x={1560} y={300} boyut={46} hiza="orta" genislik={640} agirlik={800} />
      <Not t={t} bas={K(2, "accounting")} metin="after accounting for:" x={1560} y={380} boyut={34} hiza="orta" genislik={640} />
      <Liste t={t} isaret="onay" x={1270} y={470} aralik={110} boyut={38} genislik={610} ogeler={[
        { bas: K(2, "fruit and vegetable"), metin: "Fruit and vegetable intake" },
        { bas: K(2, "olive oil"), metin: "Olive oil" },
      ]} />
    </>
  );
};

export default S12;
