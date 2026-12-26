// Sahne 6 — bir büyük elma: ~8 ons, 130 kalori, 5 g lif, 25 g doğal şeker (FDA).
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Kadrandaki bozuk rakamları örten temiz kadran (görsel koordinatı)
const Kadran = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={536} cy={790} rx={172} ry={114} fill="#F7F4E6" />
    {Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2, uzun = i % 4 === 0 ? 0.8 : 0.89;
      return <line key={i} x1={536 + Math.sin(a) * 168 * uzun} y1={790 - Math.cos(a) * 111 * uzun}
        x2={536 + Math.sin(a) * 162} y2={790 - Math.cos(a) * 107} stroke={RENK.murekkep} strokeWidth={i % 4 === 0 ? 4 : 2} />;
    })}
    <polygon points="529,788 496,690 543,784" fill={RENK.murekkep} />
    <circle cx={536} cy={790} r={15} fill={RENK.murekkep} />
    <circle cx={533} cy={787} r={5} fill="#cfc8b8" />
  </svg>
);

const DEGERLER = [
  { ifade: "130", deger: "130", ad: "CALORIES", renk: RENK.lacivert, x: 1020 },
  { ifade: "5 grams", deger: "5 g", ad: "FIBER", renk: RENK.yesil, x: 1360 },
  { ifade: "25 grams", deger: "25 g", ad: "NATURAL SUGARS", renk: RENK.altin, x: 1700 },
];

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 8, 1900], [20, 40, 1820])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "eight ounces")} capa={[620, 330]} konum={[1010, 420]} metin="ABOUT 8 OZ" renk={RENK.altin} />
      </Kamera>
      {/* kaynak hapı sağ altta: sol üstte elmanın sapını kapatıyordu */}
      <div style={{ position: "absolute", left: 1360, top: 845, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(0, "Food"), 0.5)),
        display: "flex", alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px",
        color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 26, whiteSpace: "nowrap" }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />
        U.S. Food and Drug Administration
      </div>
      <Baslik t={t} bas={K(0, "one large")} metin={b.satirlar.join(" ")} x={1360} y={210} boyut={124} hiza="orta" renk={RENK.koyuYesil} />
      {DEGERLER.map((d) => {
        const [sc, al] = pop(t, K(0, d.ifade), 0.55);
        return (
          <div key={d.ad} style={{ position: "absolute", left: d.x - 155, top: 560, width: 310, height: 240, transform: `scale(${sc})`,
            opacity: al, background: "#FCF8EC", border: `5px solid ${d.renk}`, borderRadius: 26, boxSizing: "border-box",
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)", textAlign: "center", paddingTop: 18 }}>
            <div style={{ fontFamily: ANTON, fontSize: 112, lineHeight: 1.15, color: d.renk }}>{d.deger}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert, whiteSpace: "nowrap" }}>{d.ad}</div>
          </div>
        );
      })}
    </>
  );
};

export default S06;
