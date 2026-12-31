// Sahne 18 — ortalama artış: üst +5, alt +3; potasyum düşer
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRose = K(0, "rose"), tUst = K(0, "5 points"), tAlt = K(0, "bottom"), t3 = K(0, "3 points"), tPot = K(1, "Potassium"), tAz = K(1, "lower");
  // kadran: görseldeki anlamsız rakamlar temiz bir yüzle örtülür; ibre yükselir
  const aci = -125 + 70 * einout(ilerle(t, tRose, 1.6));
  const [sc, al] = pop(t, tPot, 0.5);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={500} cy={500} rx={196} ry={214} fill="#F4EEDD" stroke={RENK.murekkep} strokeOpacity={0.45} strokeWidth={3} />
          {Array.from({ length: 33 }, (_, i) => {
            const r = ((-135 + i * (270 / 32)) * Math.PI) / 180, ic = i % 4 === 0 ? 0.76 : 0.85;
            return <line key={i} x1={500 + 178 * ic * Math.sin(r)} y1={500 - 196 * ic * Math.cos(r)} x2={500 + 178 * Math.sin(r)}
              y2={500 - 196 * Math.cos(r)} stroke={RENK.murekkep} strokeWidth={i % 4 === 0 ? 5 : 2.5} />;
          })}
          <g transform={`rotate(${aci} 500 500)`}>
            <line x1={500} y1={532} x2={500} y2={350} stroke="#8E3F2C" strokeWidth={10} strokeLinecap="round" />
          </g>
          <circle cx={500} cy={500} r={19} fill="#B9774F" stroke={RENK.murekkep} strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={tPot} capa={[240, 745]} konum={[150, 920]} metin="LICORICE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tUst - 1.4} metin={s.meta.baslik?.satirlar[0] ?? "TOP NUMBER"} x={1140} y={190} boyut={66} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={tUst} vurgu={s.meta.baslik?.vurgu ?? "+5"} not={s.meta.baslik?.not} x={1140} y={250} genislik={400} boyut={130} renk={RENK.mercan} />
      <Baslik t={t} bas={tAlt} metin="BOTTOM NUMBER" x={1610} y={190} boyut={66} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={t3} vurgu="+3" not="mmHg, about" x={1610} y={250} genislik={400} boyut={130} />
      <div style={{ position: "absolute", left: 1500, top: 700, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin={t >= tAz ? "BLOOD POTASSIUM ↓" : "BLOOD POTASSIUM"} renk={RENK.mercan} boyut={34} />
      </div>
    </>
  );
};

export default S18;
