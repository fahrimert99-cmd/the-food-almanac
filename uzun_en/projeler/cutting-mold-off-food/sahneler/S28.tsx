// Sahne 28 — sert peynir: küfün çevresinden ve altından en az 1 inç kes.
import React from "react";
import { BaslikBlok, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, random } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKes = K(1, "cut off"), tInc = K(1, "one inch"), tAlt = K(1, "below");
  const pLeke = eout(ilerle(t, tKes, 0.6));
  const pHalka = eout(ilerle(t, tInc, 0.8));
  const pAlt = eout(ilerle(t, tAlt, 0.7));
  const cx = 370, cy = 500;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1810])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {/* bıçaktaki sahte yazı örtülür */}
          <polygon points="778,326 848,276 874,318 806,362" fill="#E3E3DF" />
          <line x1={792} y1={334} x2={852} y2={294} stroke="#A9A9A6" strokeWidth={3} />
          <g opacity={pLeke}>
            {Array.from({ length: 26 }, (_, i) => (
              <circle key={i} cx={cx + (random(`a28-${i}`) - 0.5) * 70} cy={cy + (random(`b28-${i}`) - 0.5) * 38}
                r={7 + random(`c28-${i}`) * 9} fill={i % 3 ? "#6E8B6A" : "#4F6B62"} opacity={0.92} />
            ))}
          </g>
          {/* alt sınır: derinlik */}
          <g opacity={pAlt}>
            <path d={`M ${cx - 140} ${cy} v ${95 * pAlt} a 140 70 0 0 0 280 0 v ${-95 * pAlt}`} fill={RENK.mercan} fillOpacity={0.14}
              stroke={RENK.mercan} strokeWidth={5} strokeDasharray="14 10" />
          </g>
          <ellipse cx={cx} cy={cy} rx={140 * (0.5 + 0.5 * pHalka)} ry={70 * (0.5 + 0.5 * pHalka)} fill="none" stroke="#fff" strokeWidth={11} opacity={pHalka} />
          <ellipse cx={cx} cy={cy} rx={140 * (0.5 + 0.5 * pHalka)} ry={70 * (0.5 + 0.5 * pHalka)} fill="none" stroke={RENK.mercan}
            strokeWidth={6} strokeDasharray="16 10" opacity={pHalka} />
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={0.1} satirlar={["HARD CHEESE"]} x={1860} y={230} boyut={104} hiza="sag" />
      <BaslikBlok t={t} bas={K(0, "kept")} satirlar={["TRIM IT"]} x={1860} y={350} boyut={104} hiza="sag" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "cheddar")} metin="Cheddar · Parmesan" x={1860} y={430} hiza="sag" genislik={520} boyut={38} />
      <VurguRozet t={t} bas={tInc} vurgu="1 INCH" not="at least, around and below" x={1600} y={540} genislik={440} boyut={120} />
    </>
  );
};

export default S28;
