import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        {/* ağırlık plakalarındaki sahte harfleri düz metal halkayla ört */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="plaka17" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8F8C84" /><stop offset="100%" stopColor="#66645E" />
            </linearGradient>
            <pattern id="tarama17" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <path d="M0,0 H7 M0,0 V7" stroke="#24221F" strokeOpacity={0.45} strokeWidth={1.6} fill="none" />
            </pattern>
          </defs>
          <g transform="rotate(-12 366 729)">
            <path fillRule="evenodd" fill="url(#plaka17)"
              d="M285,729 a81,134 0 1,0 162,0 a81,134 0 1,0 -162,0 Z M311,731 a40,66 0 1,0 80,0 a40,66 0 1,0 -80,0 Z" />
            <path fillRule="evenodd" fill="url(#tarama17)" d="M285,729 a81,134 0 1,0 162,0 a81,134 0 1,0 -162,0 Z M311,731 a40,66 0 1,0 80,0 a40,66 0 1,0 -80,0 Z" />
            {[[74, 124], [66, 111], [58, 95], [52, 80]].map(([rx, ry]) => (
              <ellipse key={rx} cx={366} cy={729} rx={rx} ry={ry} fill="none" stroke="#2E2C28" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="9 3" />
            ))}
          </g>
          <ellipse cx={953} cy={625} rx={13} ry={24} fill="#65635D" />
          <ellipse cx={953} cy={625} rx={13} ry={24} fill="url(#tarama17)" />
        </svg>
        <Etiket t={t} bas={K(1, "Resistance")} capa={[640, 690]} konum={[900, 900]} renk={RENK.koyuYesil} metin="RESISTANCE EXERCISE" />
        <Etiket t={t} bas={K(1, "whey")} capa={[350, 330]} konum={[330, 180]} renk={RENK.koyuYesil} metin="WHEY" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "36")} satirlar={s.meta.baslik!.satirlar} x={1460} y={230} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "nothing")} vurgu="NO EXTRA GAIN" not="from adding whey" x={1460} y={460} genislik={520} boyut={92} />
      <Liste t={t} x={1270} y={710} boyut={36} aralik={82} isaret="nokta" genislik={560} ogeler={[
        { bas: K(2, "small"), metin: "SMALL TRIAL", renk: RENK.altin },
        { bas: K(2, "only men"), metin: "ONLY MEN", renk: RENK.altin },
      ]} />
    </>
  );
};
export default S17;
