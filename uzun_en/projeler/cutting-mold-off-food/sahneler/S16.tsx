// Sahne 16 — istisna: sitrinin lekeden uzağa yayıldı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// görseldeki noktaların konumu
const NOKTA: [number, number][] = [[390, 345], [500, 318], [540, 270], [305, 380], [280, 445], [260, 570], [345, 650], [520, 690],
  [575, 730], [670, 650], [790, 650], [690, 595], [730, 530], [775, 505], [770, 390], [630, 360], [560, 345], [610, 275]];

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAlan = K(1, "almost every area");
  const [sc, al] = pop(t, K(0, "citrinin"), 0.55);
  const [sk, ak] = pop(t, K(2, "certain molds"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {NOKTA.map(([x, y], i) => {
            const b = tAlan + i * 0.07;
            const [sn, an] = pop(t, b, 0.45);
            const h = ilerle(t, b, 0.9);
            return (
              <g key={i} opacity={an}>
                <circle cx={x} cy={y} r={16 * sn} fill="none" stroke={RENK.mercan} strokeWidth={4} />
                <circle cx={x} cy={y} r={16 + 26 * h} fill="none" stroke={RENK.mercan} strokeWidth={3} opacity={1 - h} />
              </g>
            );
          })}
        </svg>
        <Etiket t={t} bas={K(1, "well away")} capa={[790, 650]} konum={[1110, 700]} metin="FAR FROM THE SPOT" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "visible growth")} capa={[500, 430]} konum={[1100, 570]} metin="VISIBLE GROWTH" renk={RENK.yesil} boyut={32} />
      </Kamera>
      {s.meta.baslik && <BaslikBlok t={t} bas={K(0, "The catch")} satirlar={s.meta.baslik.satirlar} x={1440} y={150} boyut={104} hiza="orta" />}
      <div style={{ position: "absolute", left: 1440, top: 380, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="CITRININ" renk={RENK.mercan} boyut={52} />
      </div>
      {s.meta.baslik?.not && <Not t={t} bas={c[1].bas} metin={s.meta.baslik.not} x={1440} y={440} hiza="orta" genislik={800} boyut={38} />}
      <div style={{ position: "absolute", left: 1440, top: 870, transform: `translate(-50%,-50%) scale(${sk})`, opacity: ak }}>
        <Hap metin="FROM CERTAIN PLANTED MOLDS" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S16;
