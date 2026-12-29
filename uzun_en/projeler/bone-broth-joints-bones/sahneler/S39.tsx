// Sahne 39 — 160 mg, düşük sodyum çizgisinin (140 mg) biraz üstünde; kutu yüzünde iki değer (orantılı).
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const TABAN = 720, PX = 360 / 160;

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = eout(ilerle(t, K(0, "160"), 1.0));
  const aL = eout(ilerle(t, K(1, "low sodium"), 0.6));
  const y160 = TABAN - 160 * PX * p, y140 = TABAN - 140 * PX;
  const yazi = { fontFamily: INTER, fontWeight: 800 };
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(0, "9 grams")} capa={[600, 640]} konum={[260, 560]} metin="9 g PROTEIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "reduced sodium")} capa={[640, 300]} konum={[300, 170]} metin="REDUCED SODIUM BROTH" renk={RENK.altin} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={Math.min(1, p * 3)}>
            <rect x={1140} y={y160} width={110} height={TABAN - y160} rx={8} fill={RENK.altin} />
            <line x1={1125} x2={1265} y1={TABAN} y2={TABAN} stroke={RENK.murekkep} strokeWidth={4} />
            <text x={1195} y={y160 - 52} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 56, fill: RENK.lacivert }}>160 mg</text>
            <text x={1195} y={y160 - 16} textAnchor="middle" style={{ ...yazi, fontSize: 26, fill: RENK.lacivert }}>PER CUP</text>
          </g>
          <g opacity={aL}>
            <line x1={1122} x2={1122 + 336 * aL} y1={y140} y2={y140} stroke={RENK.yesil} strokeWidth={6} strokeDasharray="14 9" />
            <text x={1360} y={y140 + 40} textAnchor="middle" style={{ ...yazi, fontSize: 25, fill: RENK.koyuYesil }}>LOW SODIUM</text>
            <text x={1360} y={y140 + 74} textAnchor="middle" style={{ ...yazi, fontSize: 25, fill: RENK.koyuYesil }}>140 mg</text>
          </g>
        </svg>
      </Kamera>
      <VurguRozet t={t} bas={K(1, "modest")} vurgu="MODEST" boyut={58} x={1745} y={440} genislik={260} renk={RENK.yesil} />
    </>
  );
};

export default S39;
