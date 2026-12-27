// Sahne 38 — nasıl içtiğin önemli: yavaş yudumlama, çalkalama, şekersiz ama zararsız değil.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, einout, ilerle, pop, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// saat kadranı: bozuk rakamlar temiz bir kadranla örtülür
const MX = 1310, MY = 537;

const Gelen: React.FC<{ t: number; bas: number; metin: string; y: number }> = ({ t, bas, metin, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 50, top: y, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
      <Hap metin={metin} renk={RENK.yesil} />
    </div>
  );
};

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSip = K(1, "Sipping"), tSwish = K(2, "Swishing"), tSeker = K(3, "no added sugar");
  // akrep sabahın içinde ilerler (7 -> 12)
  const saat = 7 + 5 * einout(ilerle(t, tSip, tSwish - tSip));
  const el = (aci: number, r: number, k: number) => (
    <line x1={MX} y1={MY} x2={MX + Math.sin(aci) * r} y2={MY - Math.cos(aci) * r} stroke={RENK.murekkep} strokeWidth={k} strokeLinecap="round" />
  );
  const pYay = ilerle(t, tSip, tSwish - tSip);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={MX} cy={MY} r={212} fill="#F1EBDA" />
          <circle cx={MX} cy={MY} r={198} fill="none" stroke={RENK.murekkep} strokeOpacity={0.45} strokeWidth={2} />
          {Array.from({ length: 60 }, (_, i) => {
            const a = (i * Math.PI) / 30, b = i % 5 === 0;
            return <line key={i} x1={MX + Math.sin(a) * (b ? 160 : 186)} y1={MY - Math.cos(a) * (b ? 160 : 186)}
              x2={MX + Math.sin(a) * 196} y2={MY - Math.cos(a) * 196} stroke={RENK.murekkep} strokeWidth={b ? 8 : 2} />;
          })}
          {t >= tSip && (
            <circle cx={MX} cy={MY} r={130} fill="none" stroke={RENK.altin} strokeOpacity={0.55} strokeWidth={22}
              pathLength={12} strokeDasharray={`${5 * einout(pYay)} 12`} transform={`rotate(${210 - 90} ${MX} ${MY})`} />
          )}
          {el((saat / 12) * Math.PI * 2, 110, 14)}
          {el((saat % 1) * Math.PI * 2, 165, 8)}
          <circle cx={MX} cy={MY} r={16} fill={RENK.murekkep} />
        </svg>
        <Etiket t={t} bas={K(1, "one glass")} bitis={tSeker - 0.2} capa={[560, 640]} konum={[260, 600]} metin="ONE GLASS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "whole morning")} bitis={tSeker - 0.2} capa={[1140, 420]} konum={[1020, 150]} metin="ALL MORNING" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: sol(t, tSip - 0.2) }}>
        <Baslik t={t} bas={K(0, "How you drink")} metin="HOW YOU" x={60} y={260} boyut={100} renk={RENK.lacivert} />
        <Baslik t={t} bas={K(0, "drink")} metin="DRINK IT" x={60} y={375} boyut={100} renk={RENK.koyuYesil} />
      </div>
      <Baslik t={t} bas={K(1, "many chances")} bitis={tSwish - 0.2} metin="MANY CHANCES" x={60} y={260} boyut={62} renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "to work")} bitis={tSwish - 0.2} metin="FOR ACID" x={60} y={340} boyut={62} renk={RENK.lacivert} />
      <Baslik t={t} bas={tSwish} bitis={tSeker - 0.2} metin="SWISHING?" x={60} y={260} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "worse")} bitis={tSeker - 0.2} metin="WORSE STILL" x={60} y={370} boyut={78} renk={RENK.mercan} />
      <Gelen t={t} bas={tSeker} metin="NO ADDED SUGAR" y={190} />
      <Gelen t={t} bas={K(3, "gentler than soda")} metin="GENTLER THAN SODA" y={275} />
      <Baslik t={t} bas={K(3, "but gentler")} metin="GENTLER IS NOT" x={50} y={420} boyut={62} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(3, "not harmless") + 0.2} metin="HARMLESS" x={50} y={530} boyut={104} renk={RENK.mercan} />
    </>
  );
};

export default S38;
