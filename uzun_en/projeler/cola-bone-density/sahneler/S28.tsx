// Sahne 28 — boş çember saat kadranı olur: gün içinde telafi
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cx = 958, cy = 257;
  const aK = eout(ilerle(t, 0.15, 0.6));
  const tSonra = K(0, "later in the day");
  const aci = 20 + 220 * einout(ilerle(t, tSonra, 2.4));
  const pYay = einout(ilerle(t, tSonra, 2.4));
  const R = 140;
  const nokta = (d: number): [number, number] => [cx + R * Math.sin((d * Math.PI) / 180), cy - R * Math.cos((d * Math.PI) / 180)];
  const [x0, y0] = nokta(20), [x1, y1] = nokta(aci);
  const [sc, al] = pop(t, K(0, "less calcium"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [20, 0, 1860], [90, 0, 1740])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={aK}>
            {Array.from({ length: 12 }, (_, i) => {
              const d = (i * 30 * Math.PI) / 180;
              return <line key={i} x1={cx + 150 * Math.sin(d)} y1={cy - 150 * Math.cos(d)} x2={cx + 166 * Math.sin(d)} y2={cy - 166 * Math.cos(d)}
                stroke={RENK.murekkep} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />;
            })}
            {pYay > 0 && <path d={`M ${x0} ${y0} A ${R} ${R} 0 ${aci - 20 > 180 ? 1 : 0} 1 ${x1} ${y1}`} fill="none"
              stroke={RENK.altin} strokeWidth={14} opacity={0.75} strokeLinecap="round" />}
            <line x1={cx} y1={cy} x2={cx + 120 * Math.sin((aci * Math.PI) / 180)} y2={cy - 120 * Math.cos((aci * Math.PI) / 180)}
              stroke={RENK.lacivert} strokeWidth={10} strokeLinecap="round" />
            <circle cx={cx} cy={cy} r={13} fill={RENK.lacivert} />
          </g>
        </svg>
        <Etiket t={t} bas={K(0, "caffeine effect")} capa={[900, 760]} konum={[480, 660]} metin="CAFFEINE EFFECT" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "the body")} metin="THE BODY" x={110} y={230} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "make up")} metin="MAKES UP" x={110} y={342} boyut={100} renk={RENK.koyuYesil} />
      <Not t={t} bas={tSonra} metin="later in the day" x={1290} y={250} boyut={44} agirlik={800} />
      <Ikon t={t} bas={K(0, "losing")} ad="saat" x={1240} y={280} boyut={76} zemin={RENK.altin} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1200, top: 380, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
          <Hap metin="LESS CALCIUM LOST" renk={RENK.yesil} boyut={36} />
        </div>
      )}
      <Not t={t} bas={K(0, "afterward")} metin="afterward" x={1230} y={470} boyut={34} />
    </>
  );
};

export default S28;
