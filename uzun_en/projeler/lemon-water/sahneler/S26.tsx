// Sahne 26 — önce su: seyreltik idrarda mineraller daha az kümelenir.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, random } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(1, "More fluid"), tSey = K(1, "dilute"), tMin = K(1, "minerals"), tKum = K(1, "clump");
  const a = eout(ilerle(t, tAz, 0.5));
  const su = einout(ilerle(t, tSey, 1.8));
  // temsili kap: sıvı artınca aynı sayıda mineral daha geniş alana yayılır
  const x = 1220, w = 520, yb = 880, h = 230 + 230 * su;
  const aM = eout(ilerle(t, tMin, 0.6));
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 40, 1920], [30, 80, 1800])}>
        <Etiket t={t} bas={K(0, "water")} capa={[800, 560]} konum={[1010, 420]} metin="WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={tMin} capa={[425, 470]} konum={[210, 270]} metin="CRYSTALS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tSey} satirlar={s.meta.baslik!.satirlar} x={1480} y={170} boyut={104} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
        <rect x={x} y={yb - h} width={w} height={h} fill="#9CC3D6" opacity={0.38} />
        <line x1={x} x2={x + w} y1={yb - h} y2={yb - h} stroke="#4E86A0" strokeWidth={5} />
        <path d={`M ${x - 4} 390 L ${x - 4} ${yb} L ${x + w + 4} ${yb} L ${x + w + 4} 390`} fill="none" stroke={RENK.murekkep} strokeWidth={5} strokeLinejoin="round" />
        {Array.from({ length: 16 }, (_, i) => {
          const px = x + 50 + (i % 4) * 140 + (random(`m${i}`) - 0.5) * 60;
          const fy = (Math.floor(i / 4) + 0.5) / 4 + (random(`n${i}`) - 0.5) * 0.12;
          const py = yb - h * fy + Math.sin(t * 1.3 + i) * 5;
          return <path key={i} d={`M ${px} ${py - 15} L ${px + 13} ${py - 3} L ${px + 7} ${py + 13} L ${px - 10} ${py + 10} L ${px - 13} ${py - 6} Z`}
            fill="#D9A55B" stroke={RENK.murekkep} strokeWidth={2.5} opacity={0.45 + 0.55 * aM} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: x + w / 2, top: 905, transform: "translateX(-50%)", whiteSpace: "nowrap", opacity: a,
        fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
      <div style={{ position: "absolute", left: x + w / 2, top: 345, transform: "translateX(-50%)", whiteSpace: "nowrap",
        opacity: eout(ilerle(t, tKum, 0.5)), fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.koyuYesil }}>LESS LIKELY TO CLUMP</div>
    </>
  );
};

export default S26;
