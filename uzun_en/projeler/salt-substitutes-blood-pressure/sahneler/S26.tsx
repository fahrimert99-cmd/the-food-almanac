// Sahne 26 — daha az sodyum; fazlası su tutar, damar basıncı artabilir.
import React from "react";
import { AdimAkisi, Baslik, Etiket, INTER, Kamera, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// damar duvarını içten dışa iten oklar: [x, y başlangıç, y bitiş]
const OKLAR: [number, number, number][] = [
  [700, 450, 340], [960, 440, 320], [1220, 410, 285],
  [700, 660, 770], [960, 620, 730], [1220, 580, 690],
];

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(0, "less sodium"), tFazla = K(1, "too much sodium"), tSu = K(1, "more water"), tBas = K(1, "pressure");
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [90, 51, 1740])}>
        <Etiket t={t} bas={tAz} bitis={tFazla - 0.3} capa={[1195, 780]} konum={[1500, 860]} metin="LESS SODIUM" renk={RENK.yesil} boyut={32} />
        <Parcaciklar t={t} bas={tSu} kaynak={[520, 540]} hedef={[1500, 400]} adet={50} aralik={0.08} omur={1.8} yayilma={60}
          hedefYayilma={70} kavis={60} renk="#4E9BD1" boyut={9} tohum="su" />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {OKLAR.map(([x, y0, y1], i) => {
            const p = eout(ilerle(t, tBas + i * 0.06, 0.5));
            if (p <= 0) return null;
            const nabiz = 1 + 0.07 * Math.sin((t - tBas) * 6);
            const y = y0 + (y1 - y0) * p * nabiz, yon = y1 > y0 ? 1 : -1;
            return (
              <g key={i} opacity={p}>
                <line x1={x} y1={y0} x2={x} y2={y} stroke="#fff" strokeWidth={20} strokeLinecap="round" />
                <line x1={x} y1={y0} x2={x} y2={y} stroke={RENK.lacivert} strokeWidth={10} strokeLinecap="round" />
                <polygon points={`${x - 24},${y - yon * 6} ${x + 24},${y - yon * 6} ${x},${y + yon * 28}`} fill={RENK.lacivert} stroke="#fff" strokeWidth={4} />
              </g>
            );
          })}
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "First")} bitis={tFazla - 0.3} metin="1 · LESS SODIUM" x={960} y={180} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <AdimAkisi t={t} x={960} y={170} boyut={32} numarali={false} adimlar={[
        { bas: tFazla, metin: "TOO MUCH SODIUM", renk: RENK.mercan },
        { bas: tSu, metin: "MORE WATER", renk: "#4E9BD1" },
        { bas: tBas, metin: "MORE PRESSURE", renk: RENK.lacivert },
      ]} />
      <div style={{ position: "absolute", right: 60, top: 890, opacity: eout(ilerle(t, tSu, 0.5)) * sol(t, 1e9), fontFamily: INTER,
        fontWeight: 700, fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S26;
