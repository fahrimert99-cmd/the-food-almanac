// Sahne 27 — kilo: olağan menüde ~3 pound kayıp, ek süt ürününde sabit.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kartlar = [
    { bas: K(1, "usual menu"), sonuc: K(1, "3 pounds"), ad: "USUAL MENU", deger: "ABOUT −3 LB", renk: RENK.mercan, y: 500 },
    { bas: K(1, "extra dairy"), sonuc: K(1, "held steady"), ad: "EXTRA DAIRY", deger: "STEADY", renk: RENK.yesil, y: 710 },
  ];
  const aG = eout(ilerle(t, K(1, "small measured group"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 34, 1800])}>
        {/* kadrandaki bozuk rakamlar halka yamayla örtülür, ibre yeniden çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={488} cy={515} rx={137} ry={141} fill="none" stroke="#D5DDCB" strokeWidth={37} />
          {Array.from({ length: 24 }, (_, i) => {
            const u = (i / 24) * Math.PI * 2;
            return <line key={i} x1={488 + Math.cos(u) * 142} y1={515 + Math.sin(u) * 146} x2={488 + Math.cos(u) * 155} y2={515 + Math.sin(u) * 159}
              stroke="#4A4A40" strokeWidth={3} />;
          })}
          <line x1={470} y1={498} x2={348} y2={405} stroke="#3A3436" strokeWidth={8} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={K(0, "weight")} capa={[420, 215]} konum={[800, 190]} metin="BODY WEIGHT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(1, "held steady")} metin="WEIGHT HELD STEADY" x={1460} y={210} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1460, top: 390, transform: "translateX(-50%)", opacity: aG, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.altin }}>SMALL MEASURED GROUP</div>
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        const [s2, a2] = pop(t, k.sonuc, 0.5);
        return (
          <div key={k.ad} style={{ position: "absolute", left: 1460, top: k.y, width: 640, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
            background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 26, textAlign: "center", padding: "12px 0 16px",
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{k.ad}</div>
            <div style={{ opacity: a2, transform: `scale(${s2})`, fontFamily: ANTON, fontSize: 84, lineHeight: 1.2, color: k.renk }}>{k.deger}</div>
          </div>
        );
      })}
    </>
  );
};

export default S27;
