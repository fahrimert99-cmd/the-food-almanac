// Sahne 24 — kilo ve bel farkı yok; araştırmacılar: meyve kısıtlanmamalı. Bozuk rakamlı mezura örtülür.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSonuc = K(1, "researchers");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [20, 12, 1870], [70, 30, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <filter id="yama24" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12" /></filter>
          </defs>
          <path d="M 90 590 L 620 560 L 680 700 L 820 725 L 915 755 L 965 820 L 975 885 L 1020 1010 L 90 1010 Z" fill={RENK.kagit}
            filter="url(#yama24)" />
          <ellipse cx={965} cy={935} rx={75} ry={50} fill={RENK.kagit} filter="url(#yama24)" />
          <path d="M 130 620 L 600 590 L 660 730 L 850 760 L 940 800 L 955 960 L 130 970 Z" fill={RENK.kagit} />
        </svg>
        <Etiket t={t} bas={K(2, "fruit bowl")} capa={[1500, 640]} konum={[1700, 870]} metin="FRUIT BOWL" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={80} y={330} boyut={40} aralik={100} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "Weight"), metin: "Weight: no difference", renk: RENK.altin, bitis: tSonuc - 0.15 },
        { bas: K(0, "waist"), metin: "Waist size: no difference", renk: RENK.altin, bitis: tSonuc - 0.15 },
      ]} />
      <Not t={t} bas={tSonuc} metin="RESEARCHERS CONCLUDED" x={80} y={230} boyut={30} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "shouldn't")} satirlar={["DON'T RESTRICT", "FRUIT"]} x={76} y={340} boyut={88} />
      <Not t={t} bas={K(1, "type 2")} metin="Said of people with type 2 diabetes" x={80} y={510} boyut={32} genislik={620} />
      <Baslik t={t} bas={K(2, "welcome")} metin="WELCOME NEWS" x={80} y={700} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S24;
