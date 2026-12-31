// Sahne 18 — anlamlı katkı için günde 30 g (yaklaşık altı çay kaşığı).
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAlti = K(0, "about six");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 45, 1780])}>
        <Etiket t={t} bas={0.5} capa={[490, 450]} konum={[490, 940 - 40]} metin="PINK SALT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "authors calculated")} metin="THE AUTHORS CALCULATED" x={1500} y={170} boyut={30} hiza="orta" font="inter" aralik={4} renk={RENK.altin} />
      <VurguRozet t={t} bas={K(0, "30 grams")} vurgu="30+ g" not="of pink salt a day" x={1500} y={230} genislik={460} boyut={130} />
      {/* altı çay kaşığı simgesi */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 6 }, (_, i) => {
          const [sc, al] = pop(t, tAlti + i * 0.17, 0.4);
          const x = 1250 + i * 100, y = 570;
          return (
            <g key={i} opacity={al} transform={`translate(${x} ${y}) scale(${sc})`}>
              <rect x={-7} y={20} width={14} height={110} rx={7} fill="#8A8A92" />
              <ellipse cx={0} cy={0} rx={38} ry={50} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={5} />
              <ellipse cx={0} cy={4} rx={27} ry={35} fill="#E59AA4" />
            </g>
          );
        })}
      </svg>
      <Baslik t={t} bas={K(0, "six teaspoons") + 0.2} metin="SIX TEASPOONS" x={1500} y={775} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "meaningful nutrient")} metin="for a meaningful nutrient amount" x={1500} y={860} boyut={32} hiza="orta" font="inter" renk={RENK.lacivert} agirlik={700} />
    </>
  );
};

export default S18;
