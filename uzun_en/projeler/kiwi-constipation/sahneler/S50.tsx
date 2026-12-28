// Sahne 50 — yutma güçlüğü; ilaçlardan ayrı alma
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAsk = K(1, "And ask"), tSp = K(1, "space it");
  const p = eout(ilerle(t, tSp, 0.8));
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "psyllium")} capa={[520, 520]} konum={[220, 300]} metin="PSYLLIUM" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "your medicines")} capa={[1500, 640]} konum={[1700, 880]} metin="MEDICINES" renk={RENK.mercan} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: p }}>
          <g stroke={RENK.lacivert} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1={960 - 340 * p} y1={890} x2={960 + 340 * p} y2={890} strokeDasharray="18 12" />
            <polyline points={`${990 - 370 * p},868 ${960 - 340 * p},890 ${990 - 370 * p},912`} />
            <polyline points={`${930 + 370 * p},868 ${960 + 340 * p},890 ${930 + 370 * p},912`} />
          </g>
        </svg>
      </Kamera>
      <Ikon t={t} bas={K(0, "Do not")} bitis={tAsk - 0.1} ad="carpi" x={890} y={230} boyut={110} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(0, "Do not")} bitis={tAsk - 0.1} metin="SKIP PSYLLIUM IF" x={990} y={180} boyut={64} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "trouble swallowing")} bitis={tAsk - 0.1} metin="SWALLOWING IS HARD" x={990} y={275} boyut={76} renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "pharmacist")} metin="ASK YOUR PHARMACIST" x={1360} y={180} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tSp} metin="HOW TO SPACE IT" x={1360} y={285} boyut={60} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S50;
