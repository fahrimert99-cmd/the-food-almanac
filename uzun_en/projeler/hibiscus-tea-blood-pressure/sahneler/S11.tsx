// Sahne 11 — basamaklar evre merdiveni olur (alttan üste: yüksek-normal, evre 1, evre 2).
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (o: { ad: string; renk: string; y: number; capa: [number, number]; bas: number; ust: [string, number]; alt: [string, number]; ve: string }) => {
    const a = eout(ilerle(t, o.bas, 0.5));
    const x = 1120, yc = o.y + 82;
    return (
      <React.Fragment key={o.ad}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
          <line x1={o.capa[0]} y1={o.capa[1]} x2={o.capa[0] + (x - o.capa[0]) * a} y2={o.capa[1] + (yc - o.capa[1]) * a}
            stroke="#fff" strokeWidth={9} />
          <line x1={o.capa[0]} y1={o.capa[1]} x2={o.capa[0] + (x - o.capa[0]) * a} y2={o.capa[1] + (yc - o.capa[1]) * a}
            stroke={o.renk} strokeWidth={5} strokeDasharray="14 9" />
          <circle cx={o.capa[0]} cy={o.capa[1]} r={13} fill={o.renk} stroke="#fff" strokeWidth={4} />
        </svg>
        <div style={{ position: "absolute", left: x, top: o.y, width: 700, height: 165, opacity: a, transform: `translateX(${(1 - a) * 40}px)`,
          background: "#FCF8EC", borderLeft: `14px solid ${o.renk}`, borderRadius: 22, boxShadow: "0 10px 26px rgba(48,40,34,0.16)",
          padding: "12px 30px", boxSizing: "border-box" }}>
          <div style={{ fontFamily: ANTON, fontSize: 50, color: o.renk, lineHeight: 1.25 }}>{o.ad}</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, display: "flex", gap: 14 }}>
            <span style={{ opacity: eout(ilerle(t, o.ust[1], 0.3)) }}>TOP {o.ust[0]}</span>
            <span style={{ opacity: eout(ilerle(t, o.alt[1], 0.3)), color: RENK.gri }}>{o.ve}</span>
            <span style={{ opacity: eout(ilerle(t, o.alt[1], 0.3)) }}>BOTTOM {o.alt[0]}</span>
          </div>
        </div>
      </React.Fragment>
    );
  };
  return (
    <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 12, 1870])}>
      <BaslikBlok t={t} bas={0.3} satirlar={["KNOW YOUR", "STAGE"]} x={1120} y={160} boyut={92} />
      {kart({ ad: "ELEVATED", renk: RENK.altin, y: 715, capa: [700, 600], bas: K(0, "Elevated"), ust: ["120–129", K(0, "120")], alt: ["<80", K(0, "bottom under")], ve: "AND" })}
      {kart({ ad: "STAGE 1", renk: "#D07A35", y: 535, capa: [640, 450], bas: K(1, "Stage one"), ust: ["130+", K(1, "130")], alt: ["80+", K(1, "80")], ve: "OR" })}
      {kart({ ad: "STAGE 2", renk: RENK.mercan, y: 355, capa: [540, 325], bas: K(2, "Stage two"), ust: ["140+", K(2, "140")], alt: ["90+", K(2, "90")], ve: "OR" })}
    </Kamera>
  );
};

export default S11;
