// Sahne 20 — aç olmayınca kişiden kişiye daha çok değişim; TSH bir laboratuvar değeri.
import React from "react";
import { ANTON, IkonYol, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

const kart: React.CSSProperties = { position: "absolute", background: "rgba(252,248,236,0.96)", borderRadius: 28,
  boxShadow: "0 12px 30px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYay = K(0, "swung"), tAc = K(0, "not taken"), tTah = K(1, "predictable"), tTsh = K(2, "TSH"), tOl = K(2, "did not measure");
  const a1 = eout(ilerle(t, tYay, 0.5)) * sol(t, tTsh - 0.35);
  const [sp, ap] = pop(t, tTah, 0.5);
  const [s2, a2] = pop(t, tTsh, 0.5);
  const [s3, a3] = pop(t, tOl, 0.5);
  const satirlar = [
    { ad: "FASTING", y: 150, yay: 45, renk: RENK.yesil, bas: tYay },
    { ad: "NOT FASTING", y: 260, yay: 190, renk: RENK.mercan, bas: tAc },
  ];
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 60, 1780])} />
      <div style={{ ...kart, left: 510, top: 80, width: 900, height: 370, opacity: a1 }}>
        <div style={{ position: "absolute", left: 40, top: 26, fontSize: 32, letterSpacing: 2 }}>PERSON-TO-PERSON SPREAD</div>
        <div style={{ position: "absolute", right: 30, top: 30, fontSize: 20, color: RENK.gri, letterSpacing: 2 }}>ILLUSTRATIVE</div>
        <svg width={900} height={370} style={{ position: "absolute", left: 0, top: 0 }}>
          {satirlar.map((r) => (
            <g key={r.ad}>
              <text x={40} y={r.y + 9} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, fill: r.renk }} opacity={eout(ilerle(t, r.bas, 0.4))}>{r.ad}</text>
              <line x1={290} x2={860} y1={r.y} y2={r.y} stroke={RENK.murekkep} strokeOpacity={0.15} strokeWidth={3} />
              {Array.from({ length: 14 }, (_, i) => (
                <circle key={i} cx={575 + (i / 13 - 0.5) * 2 * r.yay * eout(ilerle(t, r.bas, 1.2)) + (random(`x${r.ad}${i}`) - 0.5) * 18}
                  cy={r.y + (random(`y${r.ad}${i}`) - 0.5) * 36} r={10} fill={r.renk} opacity={0.85 * eout(ilerle(t, r.bas + i * 0.04, 0.3))} />
              ))}
            </g>
          ))}
        </svg>
        <div style={{ position: "absolute", left: 450, top: 310, transform: `translateX(-50%) scale(${sp})`, opacity: ap, whiteSpace: "nowrap",
          background: RENK.yesil, color: "#fff", borderRadius: 999, padding: "5px 26px", fontSize: 26 }}>FASTING: MOST PREDICTABLE</div>
      </div>
      <div style={{ ...kart, left: 560, top: 110, width: 800, textAlign: "center", padding: "16px 0 24px", opacity: a2, transform: `scale(${s2})` }}>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 96, color: RENK.koyuYesil }}>TSH</div>
        <div style={{ fontSize: 34 }}>a lab number</div>
      </div>
      <div style={{ ...kart, left: 560, top: 360, width: 800, border: `4px solid ${RENK.mercan}`, padding: "20px 0", opacity: a3,
        transform: `scale(${s3})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
        <span style={{ width: 62, height: 62, borderRadius: "50%", background: RENK.mercan, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="carpi" boyut={36} renk="#fff" />
        </span>
        <span style={{ fontSize: 34 }}>QUALITY OF LIFE: NOT MEASURED</span>
      </div>
    </>
  );
};

export default S20;
