// Sahne 18 — damar genişlemesi iyileşti; HDL, tansiyon, kan şekeri, kilo değişmedi.
import React from "react";
import { ANTON, Etiket, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Manşetteki sahte yazı ve göstergedeki bozuk rakamlar örtülür (görsel koordinatı)
const CX = 607, CY = 687;
const Yama: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <radialGradient id="manset">
        <stop offset="0.7" stopColor="#80848A" />
        <stop offset="1" stopColor="#80848A" stopOpacity={0} />
      </radialGradient>
    </defs>
    <g transform="rotate(-16 558 532)">
      <ellipse cx={558} cy={532} rx={118} ry={52} fill="url(#manset)" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={478 + (i % 3) * 9} x2={636 - (i % 4) * 8} y1={502 + i * 6} y2={503 + i * 6} stroke="#3F4248" strokeWidth={1.6} opacity={0.5} />
      ))}
    </g>
    <circle cx={CX} cy={CY} r={86} fill="#F6F3EA" />
    {Array.from({ length: 30 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2 + Math.PI * 0.67, b = i % 5 === 0 ? 0.74 : 0.84;
      return <line key={i} x1={CX + Math.cos(a) * 80 * b} y1={CY + Math.sin(a) * 80 * b} x2={CX + Math.cos(a) * 80}
        y2={CY + Math.sin(a) * 80} stroke="#2A2620" strokeWidth={i % 5 === 0 ? 3.5 : 2} />;
    })}
    <line x1={CX} y1={CY} x2={CX - 30} y2={CY + 44} stroke="#1D1A16" strokeWidth={5} strokeLinecap="round" />
    <circle cx={CX} cy={CY} r={23} fill="#C9C9C6" stroke="#2A2620" strokeWidth={3} />
  </svg>
);

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.15;
  const gen = eout(ilerle(t, K(0, "widen"), 1.0));
  const a = eout(ilerle(t, K(0, "small blood"), 0.5)) * sol(t, cikis);
  const h = 34 + 30 * gen;
  const ogeler = [
    { m: "HDL", alt: "“good” cholesterol", bas: K(1, "HDL"), x: 255 },
    { m: "BLOOD PRESSURE", bas: K(1, "blood pressure"), x: 725 },
    { m: "BLOOD SUGAR", bas: K(1, "blood sugar"), x: 1195 },
    { m: "BODY WEIGHT", bas: K(1, "body weight"), x: 1665 },
  ];
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [20, 0, 1880], [40, 0, 1840])}>
        <Yama />
        <Etiket t={t} bas={K(0, "A test")} bitis={cikis} capa={[1360, 420]} konum={[1660, 300]} metin="APPLE PERIOD" renk={RENK.yesil} />
      </Kamera>
      {/* temsili damar: genişleme */}
      <div style={{ opacity: a }}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={90} y={110} width={680} height={300} rx={30} fill="#FCF8EC" stroke={RENK.yesil} strokeWidth={4} />
          <rect x={150} y={270 - h} width={560} height={h * 2} fill={RENK.mercan} opacity={0.2} />
          {[-1, 1].map((y) => (
            <line key={y} x1={150} x2={710} y1={270 + y * h} y2={270 + y * h} stroke={RENK.mercan} strokeWidth={14} strokeLinecap="round" />
          ))}
          {[-1, 1].map((y) => (
            <path key={y} d={`M 430 ${270 + y * 8} V ${270 + y * (h - 16)} m -14 ${-y * 14} l 14 ${y * 14} l 14 ${-y * 14}`}
              fill="none" stroke={RENK.lacivert} strokeWidth={6} strokeLinecap="round" />
          ))}
        </svg>
        <div style={{ position: "absolute", left: 90, width: 680, top: 126, textAlign: "center", fontFamily: ANTON, fontSize: 40,
          color: RENK.lacivert }}>SMALL VESSELS WIDEN BETTER</div>
        <div style={{ position: "absolute", left: 90, width: 680, top: 376, textAlign: "center", fontFamily: INTER, fontWeight: 800,
          fontSize: 17, letterSpacing: 3, color: RENK.altin }}>ILLUSTRATIVE</div>
      </div>
      <Ikon t={t} bas={K(0, "improved")} bitis={cikis} ad="onay" x={770} y={120} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 26, display: "flex", justifyContent: "center",
        opacity: eout(ilerle(t, c[1].bas, 0.5)) }}>
        <div style={{ background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "4px 36px", fontFamily: ANTON, fontSize: 40,
          letterSpacing: 1.5 }}>NO MEANINGFUL CHANGE</div>
      </div>
      {ogeler.map((o) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.m} style={{ position: "absolute", left: o.x - 215, top: 100, width: 430, height: 88, transform: `scale(${sc})`,
            opacity: al, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#FCF8EC",
            border: `4px solid ${RENK.lacivert}`, borderRadius: 24, fontFamily: INTER, color: RENK.lacivert }}>
            <div style={{ fontWeight: 800, fontSize: 34 }}>{o.m}</div>
            {o.alt && <div style={{ fontWeight: 600, fontSize: 24 }}>{o.alt}</div>}
          </div>
        );
      })}
    </>
  );
};

export default S18;
