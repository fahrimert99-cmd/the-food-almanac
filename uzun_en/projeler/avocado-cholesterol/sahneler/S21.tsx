// Sahne 21 — kilo artmadı; bildirilen ~117 kalori, lif ve diyet kalitesi yüksek.
import React from "react";
import { Baslik, IkonYol, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Kadrandaki uydurma rakamların üstüne temiz kadran (görsel koordinatı)
const CX = 567, CY = 736, RX = 150, RY = 80;

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const cipler = [
    { bas: K(1, "fiber intake"), ad: "FIBER INTAKE", y: 760 },
    { bas: K(1, "diet quality"), ad: "DIET QUALITY", y: 860 },
  ];
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [30, 60, 1760])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#F4F2EC" stroke="#4a4a48" strokeWidth={3} />
          {Array.from({ length: 40 }, (_, i) => {
            const a = (i / 40) * Math.PI * 2, k = i % 5 ? 0.9 : 0.8;
            return <line key={i} x1={CX + Math.cos(a) * RX * 0.96} y1={CY + Math.sin(a) * RY * 0.96}
              x2={CX + Math.cos(a) * RX * k} y2={CY + Math.sin(a) * RY * k} stroke="#333" strokeWidth={i % 5 ? 2 : 4} />;
          })}
          <line x1={CX} y1={CY} x2={CX + 6} y2={CY - 58} stroke="#222" strokeWidth={6} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={11} fill="#333" />
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "reassuring")} metin="ONE REASSURING FINDING" x={1470} y={136} boyut={28} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <Baslik t={t} bas={K(0, "body weight")} metin={b.satirlar[0]} x={1470} y={235} boyut={112} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "did not")} metin={b.satirlar[1]} x={1470} y={362} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "117")} vurgu="+117" not="calories a day, as reported by the avocado group" x={1470} y={462} genislik={480} boyut={130} />
      {cipler.map((c) => {
        const [sc, al] = pop(t, c.bas, 0.5);
        return (
          <div key={c.ad} style={{ position: "absolute", left: 1230, top: c.y, width: 480, height: 80, opacity: al, transform: `scale(${sc})`,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 20, background: "#FCF8EC", border: `3px solid ${RENK.yesil}`,
            borderRadius: 999, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, boxSizing: "border-box" }}>
            <span style={{ display: "flex", transform: "rotate(-90deg)" }}><IkonYol ad="ok" boyut={42} renk={RENK.yesil} /></span>{c.ad}
          </div>
        );
      })}
    </>
  );
};

export default S21;
