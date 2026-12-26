// Sahne 20 — bir saat beklemek: %37 → %18. Görseldeki bozuk rakamlı kadran temiz bir kadranla örtülür.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const CX = 972, CY = 558, R = 171;

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t1 = K(0, "37"), tSaat = K(1, "one hour"), t2 = K(1, "18"), tYari = K(2, "halved");
  const h = einout(ilerle(t, tSaat, 1.4)); // akrep/yelkovan bir saat ilerler
  const el = (aci: number, boy: number, w: number) => (
    <line x1={CX} y1={CY} x2={CX + Math.sin(aci) * boy} y2={CY - Math.cos(aci) * boy} stroke={RENK.murekkep} strokeWidth={w} strokeLinecap="round" />
  );
  const satir = (bas: number, ust: string, sayi: string, renk: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1600, top: y, width: 480, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "10px 0 14px", textAlign: "center" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1.1, color: renk }}>{sayi}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1780])}>
        {/* görseldeki dikey ton dikişi yumuşatılır */}
        <div style={{ position: "absolute", left: 1254, top: 0, width: 300, height: 700, background: "linear-gradient(to right, rgba(238,236,229,1) 0%, rgba(238,236,229,0.85) 20%, rgba(238,236,229,0) 100%)" }} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={CX} cy={CY} r={R} fill="#F3EEDC" stroke="#8A7440" strokeWidth={4} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={CX + Math.sin(a) * (R - 34)} y1={CY - Math.cos(a) * (R - 34)} x2={CX + Math.sin(a) * (R - 12)}
              y2={CY - Math.cos(a) * (R - 12)} stroke={RENK.murekkep} strokeWidth={i % 3 ? 5 : 10} />;
          })}
          {h > 0 && <path d={`M ${CX} ${CY - R + 46} A ${R - 46} ${R - 46} 0 ${h > 0.5 ? 1 : 0} 1 ${CX + Math.sin(h * 6.2) * (R - 46)} ${CY - Math.cos(h * 6.2) * (R - 46)}`}
            fill="none" stroke={RENK.altin} strokeWidth={12} opacity={0.8} />}
          {el((-2 + h) * (Math.PI / 6), 82, 13)}
          {el(h * Math.PI * 2, 122, 8)}
          <circle cx={CX} cy={CY} r={12} fill={RENK.murekkep} />
        </svg>
        <Etiket t={t} bas={K(0, "porridge")} bitis={t2} capa={[380, 720]} konum={[370, 470]} renk={RENK.altin} metin="PORRIDGE" />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1600} y={180} boyut={82} hiza="orta" />
      {satir(t1, "TEA WITH PORRIDGE", "–37%", RENK.mercan, 350)}
      {satir(t2, "ONE HOUR LATER", "–18%", RENK.yesil, 550)}
      {(() => {
        const [sc, al] = pop(t, tYari, 0.55);
        return <div style={{ position: "absolute", left: 1600, top: 745, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
          background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>ROUGHLY HALVED</div>;
      })()}
    </>
  );
};

export default S20;
