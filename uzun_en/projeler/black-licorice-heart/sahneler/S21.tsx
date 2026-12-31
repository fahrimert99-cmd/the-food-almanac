// Sahne 21 — çapraz deneme: meyan dönemi ve meyansız tuzlu şeker dönemi
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const haplar = [
    { x: 960, y: 40, ad: "RANDOMIZED CROSSOVER TRIAL", bas: K(0, "randomized"), renk: RENK.altin, boyut: 36 },
    { x: 960, y: 920 - 800, ad: "28 VOLUNTEERS · MOSTLY IN THEIR 20s", bas: K(0, "28"), renk: RENK.yesil, boyut: 28 },
    { x: 495, y: 270, ad: "PERIOD: LICORICE", bas: K(0, "ate just"), renk: RENK.mercan, boyut: 30 },
    { x: 1435, y: 270, ad: "SEPARATE PERIOD", bas: c[1].bas + 0.2, renk: RENK.yesil, boyut: 30 },
  ];
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [36, 12, 1848])}>
        {/* kadrandaki anlamsız rakamlar temiz yüzle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={965} cy={329} r={119} fill="#F7F3E8" stroke={RENK.murekkep} strokeOpacity={0.4} strokeWidth={2} />
          {Array.from({ length: 31 }, (_, i) => {
            const r = ((-135 + i * 9) * Math.PI) / 180, ic = i % 5 === 0 ? 88 : 98;
            return <line key={i} x1={965 + ic * Math.sin(r)} y1={329 - ic * Math.cos(r)} x2={965 + 108 * Math.sin(r)}
              y2={329 - 108 * Math.cos(r)} stroke={RENK.murekkep} strokeWidth={i % 5 === 0 ? 4 : 2} />;
          })}
          <line x1={965} y1={329} x2={1030} y2={277} stroke={RENK.murekkep} strokeWidth={8} strokeLinecap="round" />
          <circle cx={965} cy={329} r={14} fill="#8A7447" stroke={RENK.murekkep} strokeWidth={3} />
          {/* sol alttaki küçük imza */}
          <rect x={135} y={1008} width={70} height={26} fill="#F4EFE3" />
        </svg>
        <Etiket t={t} bas={K(0, "3 grams")} capa={[495, 600]} konum={[380, 870]} metin="JUST OVER 3 G DAILY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "two weeks")} capa={[560, 540]} konum={[190, 420]} metin="2 WEEKS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "salty candy")} capa={[1435, 590]} konum={[1490, 870]} metin="SALTY CANDY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "without")} capa={[1520, 500]} konum={[1690, 400]} metin="NO LICORICE" renk={RENK.yesil} />
      </Kamera>
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.ad} style={{ position: "absolute", left: h.x, top: h.y, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
            <Hap metin={h.ad} renk={h.renk} boyut={h.boyut} />
          </div>
        );
      })}
    </>
  );
};

export default S21;
