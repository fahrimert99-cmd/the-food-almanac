// Sahne 25 — düz sayılar: kırık oranları ve bir kırığı önlemek için gereken kişi sayısı.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.2;
  const kartlar = [
    { bas: K(0, "3.7"), ad: "DAIRY HOMES", deger: "3.7%", renk: RENK.yesil, y: 360 },
    { bas: K(0, "5.2"), ad: "OTHER HOMES", deger: "5.2%", renk: RENK.mercan, y: 610 },
  ];
  const t52 = K(1, "52"), tBir = K(1, "one fracture");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "richer menu")} capa={[850, 340]} konum={[900, 150]} metin="RICHER MENU" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={880} />
      <Baslik t={t} bas={K(0, "fractures")} bitis={cik} metin="ANY FRACTURE" x={1500} y={210} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        const a = al * sol(t, cik);
        if (a <= 0) return null;
        return (
          <div key={k.ad} style={{ position: "absolute", left: 1500, top: k.y, width: 520, transform: `translate(-50%,0) scale(${sc})`,
            opacity: a, background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 26, textAlign: "center", padding: "10px 0 16px",
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 120, lineHeight: 1.1, color: k.renk }}>{k.deger}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{k.ad}</div>
          </div>
        );
      })}
      {/* 52 kişi: her nokta bir sakin, biri vurgulanır */}
      <Baslik t={t} bas={t52} metin="ABOUT 52 PEOPLE" x={1500} y={250} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 52 }, (_, i) => {
          const x = 1500 + ((i % 13) - 6) * 52, y = 400 + Math.floor(i / 13) * 100;
          const a = eout(ilerle(t, t52 + 0.1 + i * 0.015, 0.3));
          const bir = i === 19;
          const p = bir ? eout(ilerle(t, tBir, 0.5)) : 0;
          return (
            <g key={i} opacity={a} fill={bir && p > 0.3 ? RENK.altin : RENK.gri} transform={`translate(${x} ${y}) scale(${1 + 0.35 * p})`}>
              <circle cx={0} cy={-16} r={12} />
              <path d="M -17 34 C -17 6 -10 0 0 0 C 10 0 17 6 17 34 Z" />
            </g>
          );
        })}
      </svg>
      {(() => {
        const [sc, al] = pop(t, tBir + 0.1, 0.5);
        return (
          <div style={{ position: "absolute", left: 1500, top: 800, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
            background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
            1 FRACTURE PREVENTED
          </div>
        );
      })()}
    </>
  );
};

export default S25;
