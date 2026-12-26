// Sahne 20 — sınırlılıklar: büyüteçli defter solda, üç madde sağda.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Defterdeki sahte karalamalar (görsel koordinatı)
const LEKE: [number, number, string][] = [[209, 610, "#F8F6EE"], [385, 840, "#F8F6EE"], [981, 675, "#F8F6EE"]];

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 40, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {LEKE.map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={x > 900 ? 13 : 22} ry={x > 900 ? 9 : 14} fill={r} opacity={0.92} />)}
        </svg>
        <Etiket t={t} bas={K(1, "apples")} capa={[520, 380]} konum={[870, 250]} metin="APPLES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "limits") - 0.1} metin={s.meta.baslik?.satirlar[0] ?? "THE LIMITS"} x={1150} y={250} boyut={130} renk={RENK.koyuYesil} />
      <Liste t={t} x={1150} y={390} aralik={150} boyut={40} genislik={760} isaret="sayi" ogeler={[
        { bas: K(1, "People knew"), metin: "PEOPLE KNEW WHAT THEY ATE", renk: RENK.lacivert },
        { bas: K(1, "not a perfect"), metin: "A DRINK IS NOT A SOLID FRUIT", renk: RENK.altin },
        { bas: K(2, "few more calories"), metin: "APPLES: A FEW MORE CALORIES", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S20;
