// Sahne 8 — buz dıştan içe erir.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// dıştan merkeze bakan oklar (görsel koordinatı): kuyruk, uç
const OKLAR: [number, number, number, number][] = [
  [690, 130, 690, 250], [1140, 240, 1010, 320], [1170, 560, 1035, 525], [230, 200, 360, 300],
];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tDis = K(0, "outside"), tYuzey = K(1, "surface"), tOrta = K(1, "middle"), tZaman = K(2, "time"), tSicak = K(2, "warm");
  const pZ = eout(ilerle(t, tZaman, 0.6));
  const pDis = ilerle(t, tZaman + 0.2, 2.2), pOrta = eout(ilerle(t, K(2, "center"), 0.9));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 30, 1830])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {OKLAR.map(([x1, y1, x2, y2], i) => {
            const p = eout(ilerle(t, tDis + i * 0.08, 0.6));
            const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p, a = Math.atan2(y2 - y1, x2 - x1);
            const uc = (d: number) => `${x - 26 * Math.cos(a + d)},${y - 26 * Math.sin(a + d)}`;
            return p > 0 ? (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x} y2={y} stroke={RENK.mercan} strokeWidth={10} strokeLinecap="round" />
                <polygon points={`${x},${y} ${uc(0.55)} ${uc(-0.55)}`} fill={RENK.mercan} />
              </g>
            ) : null;
          })}
        </svg>
        <Etiket t={t} bas={tYuzey} capa={[425, 430]} konum={[260, 900]} metin="SURFACE SOFTENS FIRST" renk={RENK.mercan} />
        <Etiket t={t} bas={tOrta} capa={[690, 450]} konum={[980, 900]} metin="MIDDLE STAYS HARD" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={tYuzey - 0.2} satirlar={m.baslik!.satirlar} x={1560} y={250} boyut={100} hiza="orta" />
      {pZ > 0 && (
        <div style={{ position: "absolute", left: 1290, top: 520, width: 560, height: 330, opacity: pZ, background: "#FCF8EC",
          border: `3px solid ${RENK.murekkep}`, borderRadius: 24, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
          {[["OUTSIDE", 40, 0.25, pDis], ["CENTER", 150, 0.78, pOrta]].map(([ad, y, erime, p]) => (
            <React.Fragment key={ad as string}>
              <div style={{ position: "absolute", left: 30, top: y as number, fontSize: 28, letterSpacing: 2 }}>{ad}</div>
              <div style={{ position: "absolute", left: 30, top: (y as number) + 44, width: 500, height: 38, borderRadius: 19,
                overflow: "hidden", background: "#E8E2D2" }}>
                <div style={{ width: 500 * (p as number), height: 38, display: "flex" }}>
                  <div style={{ width: 500 * (erime as number), flex: "none", background: "#9DBBD0" }} />
                  <div style={{ width: 500, flex: "none", background: RENK.mercan }} />
                </div>
              </div>
            </React.Fragment>
          ))}
          <div style={{ position: "absolute", left: 30, top: 272, fontSize: 24, opacity: eout(ilerle(t, tSicak, 0.4)) }}>
            <span style={{ color: "#5E86A6" }}>■ FROZEN</span> <span style={{ color: RENK.mercan, marginLeft: 18 }}>■ WARM</span>
          </div>
          <div style={{ position: "absolute", right: 24, top: 276, fontSize: 18, letterSpacing: 2, color: RENK.gri }}>ILLUSTRATIVE</div>
        </div>
      )}
    </>
  );
};

export default S08;
