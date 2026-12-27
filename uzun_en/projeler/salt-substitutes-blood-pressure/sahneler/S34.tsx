// Sahne 34: denemenin diğer sınırları, boş defter sayfalarında.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const maddeler = [
    { bas: K(1, "knew which"), ust: "NOT BLINDED", alt: "they knew their salt", y: 240 },
    { bas: K(2, "high risk"), ust: "ALL HIGH RISK", alt: "", y: 440 },
    { bas: K(3, "one quarter"), ust: "¼ POTASSIUM", alt: "chloride in the blend", y: 700 },
  ];
  const aN = eout(ilerle(t, K(2, "less about"), 0.5));
  const aM = eout(ilerle(t, K(3, "less than"), 0.5));
  const tQ = K(3, "one quarter");
  const [sc, al] = pop(t, tQ - 0.2, 0.5);
  const pq = eout(ilerle(t, tQ, 0.9));
  const R = 62, C = 2 * Math.PI * R;
  const not: React.CSSProperties = { position: "absolute", left: 1054, fontFamily: INTER, fontWeight: 700, fontSize: 30, lineHeight: 1.3, color: RENK.lacivert, width: 410 };
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 24, 1820])} />
      <Baslik t={t} bas={K(0, "other limits")} metin="OTHER LIMITS" x={310} y={240} boyut={76} renk={RENK.koyuYesil} />
      {maddeler.map((m, i) => {
        const [ms, ma] = pop(t, m.bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", left: 975, top: m.y, opacity: ma }}>
            <div style={{ position: "absolute", left: 0, top: 4, width: 60, height: 60, borderRadius: "50%", background: RENK.altin, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 32, transform: `scale(${ms})` }}>{i + 1}</div>
            <div style={{ position: "absolute", left: 80, top: 0, fontFamily: ANTON, fontSize: 48, color: RENK.lacivert, whiteSpace: "nowrap" }}>{m.ust}</div>
            {m.alt && <div style={{ position: "absolute", left: 80, top: 68, fontFamily: INTER, fontWeight: 600, fontSize: 30, color: RENK.gri, whiteSpace: "nowrap" }}>{m.alt}</div>}
          </div>
        );
      })}
      <div style={{ ...not, top: 512, opacity: aN }}>less is known about normal blood pressure</div>
      <div style={{ ...not, top: 822, opacity: aM, color: RENK.mercan }}>less than some products sold here</div>
      {/* dörtte bir halkası */}
      <div style={{ position: "absolute", left: 0, top: 0, opacity: al }}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <g transform={`translate(650 790) scale(${sc}) rotate(-90)`}>
            <circle r={R} fill="none" stroke="#DCD3C0" strokeWidth={40} />
            <circle r={R} fill="none" stroke={RENK.altin} strokeWidth={40} strokeDasharray={`${C * 0.25 * pq} ${C}`} />
          </g>
        </svg>
        <div style={{ position: "absolute", left: 650, top: 790, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 52, color: RENK.lacivert }}>¼</div>
      </div>
    </>
  );
};

export default S;
