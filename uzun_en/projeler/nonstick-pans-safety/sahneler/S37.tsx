// Sahne 37: 6 saat domates sosu — nikel 26 kata, krom 7 kata kadar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Görseldeki kadran bozuk rakamlı: üstüne temiz kadran
const CX = 892, CY = 703;

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const saat = 6 * einout(ilerle(t, K(0, "six hours"), 2.2));
  const ibre = (derece: number, boy: number, w: number) => {
    const r = ((derece - 90) * Math.PI) / 180;
    return <line x1={CX} y1={CY} x2={CX + boy * Math.cos(r)} y2={CY + boy * Math.sin(r)} stroke={RENK.murekkep} strokeWidth={w} strokeLinecap="round" />;
  };
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 25, 1830])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={CX} cy={CY} rx={102} ry={107} fill="#F4EFDF" stroke="#6B5528" strokeWidth={3} />
          {Array.from({ length: 12 }, (_, i) => {
            const r = (i * Math.PI) / 6, ic = i % 3 ? 82 : 72;
            return <line key={i} x1={CX + ic * Math.sin(r)} y1={CY - ic * 1.05 * Math.cos(r)} x2={CX + 92 * Math.sin(r)} y2={CY - 96 * Math.cos(r)}
              stroke={RENK.murekkep} strokeWidth={i % 3 ? 3 : 6} />;
          })}
          {ibre(saat * 30, 54, 8)}
          {ibre(saat * 360, 80, 5)}
          <circle cx={CX} cy={CY} r={9} fill={RENK.altin} />
        </svg>
        <Etiket t={t} bas={K(0, "six hours")} bitis={K(0, "nickel levels") - 0.7} capa={[940, 610]} konum={[1250, 470]} metin="6 HOURS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "tomato sauce")} bitis={K(0, "nickel levels") - 0.7} capa={[600, 315]} konum={[1250, 300]} metin="TOMATO SAUCE" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "nickel levels") - 0.4, 0.6))} taraf="sag" genislik={760} />
      <BaslikBlok t={t} bas={K(0, "nickel levels") - 0.1} satirlar={b.satirlar} x={1500} y={190} boyut={80} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "26-fold") - 0.1} vurgu={b.vurgu!} not={b.not} x={1500} y={360} genislik={500} />
      <VurguRozet t={t} bas={K(0, "7-fold") - 0.1} vurgu="UP TO 7X" not="chromium in the sauce" x={1500} y={580} genislik={500} boyut={80} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "depending")} metin="Depends on the grade of steel" x={1500} y={800} hiza="orta" genislik={600} boyut={32} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S37;
