// Sahne 4: kanal tanıtımı, bardaktaki içki ve on erkek.
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBardak = K(1, "in the glass"), tOn = K(1, "those ten men");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={tBardak} capa={[500, 640]} konum={[220, 540]} metin="IN THE GLASS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food Almanac")} bitis={K(1, "start") - 0.1} metin={MARKA.ad.toUpperCase()} x={640} y={220}
        boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      {/* on erkek: basit siluetler */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 10 }, (_, k) => {
          const [sc, al] = pop(t, tOn + k * 0.06, 0.4);
          return (
            <g key={k} opacity={al} transform={`translate(${280 + k * 80} 250) scale(${sc})`} fill={RENK.lacivert}>
              <circle cx={0} cy={-32} r={17} />
              <path d="M -26 36 C -26 -4 -14 -10 0 -10 C 14 -10 26 -4 26 36 Z" />
            </g>
          );
        })}
      </svg>
      <Baslik t={t} bas={tOn} metin="TEN MEN" x={640} y={150} boyut={84} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S04;
