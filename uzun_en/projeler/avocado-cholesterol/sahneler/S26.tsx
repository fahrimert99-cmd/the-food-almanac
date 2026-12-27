// Sahne 26 — üç test diyeti: solda malzemeler, sağda sırayla gelen üç kart.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kartlar = [
    { bas: K(0, "first test diet"), ust: "DIET 1", ana: "LOWER FAT", alt: "more grains", renk: RENK.altin },
    { bas: K(1, "second"), ust: "DIET 2", ana: "MODERATE FAT", alt: "oils rich in monounsaturated fat", renk: RENK.koyuYesil },
    { bas: K(2, "third"), ust: "DIET 3", ana: "MODERATE FAT", alt: "one avocado every day", renk: RENK.yesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "grains")} capa={[330, 500]} konum={[330, 270]} metin="GRAINS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "special oils")} capa={[745, 540]} konum={[900, 230]} metin="OILS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "one avocado")} capa={[880, 910 - 140]} konum={[1040, 890]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={["THREE DIETS"]} x={1150} y={180} boyut={110} />
      {kartlar.map((k, i) => {
        const p = eout(ilerle(t, k.bas, 0.5));
        return p > 0 ? (
          <div key={i} style={{ position: "absolute", left: 1150, top: 290 + i * 200, width: 690, height: 170, opacity: p,
            transform: `translateX(${(1 - p) * 50}px)`, background: RENK.kagitAcik, borderLeft: `16px solid ${k.renk}`, borderRadius: 20,
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)", padding: "16px 30px", boxSizing: "border-box", fontFamily: INTER }}>
            <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: 5, color: k.renk }}>{k.ust}</div>
            <div style={{ fontWeight: 800, fontSize: 46, color: RENK.lacivert }}>{k.ana}</div>
            <div style={{ fontWeight: 500, fontSize: 30, color: RENK.lacivert }}>{k.alt}</div>
          </div>
        ) : null;
      })}
    </>
  );
};

export default S26;
