// Sahne 23 — kalsiyum ve protein yükseldi; diğer evler aynı menü; iki yıl takip.
import React from "react";
import { ANTON, Hap, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sm, am] = pop(t, K(1, "usual menus"), 0.5);
  const aT = eout(ilerle(t, c[2].bas, 0.5));
  const p = ilerle(t, K(2, "tracked"), K(2, "years") - K(2, "tracked") + 0.3);
  const [sf, af] = pop(t, K(2, "fractures"), 0.5);
  const [sd, ad] = pop(t, K(2, "falls"), 0.5);
  const [sy, ay] = pop(t, K(2, "two years"), 0.5);
  const x0 = 880, x1 = 1720;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])} />
      <VurguRozet t={t} bas={K(0, "1,140")} bitis={c[1].bas} vurgu="≈ 1,140 mg" not="calcium a day" x={1100} y={140} genislik={500} boyut={96} />
      <VurguRozet t={t} bas={K(0, "69 grams")} bitis={c[1].bas} vurgu="≈ 69 g" not="protein a day" x={1600} y={140} genislik={400} boyut={96} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1300, top: 140, transform: `translate(-50%, -50%) scale(${sm})`, opacity: am }}>
        <Hap metin="OTHER HOMES: USUAL MENUS" renk={RENK.lacivert} boyut={36} />
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aT * sol(t, 1e9)}>
          <line x1={x0} y1={270} x2={x1} y2={270} stroke={RENK.murekkep} strokeOpacity={0.2} strokeWidth={12} strokeLinecap="round" />
          <line x1={x0} y1={270} x2={x0 + (x1 - x0) * p} y2={270} stroke={RENK.altin} strokeWidth={12} strokeLinecap="round" />
          {[0, 0.5, 1].map((f) => (
            <circle key={f} cx={x0 + (x1 - x0) * f} cy={270} r={15} fill={p >= f ? RENK.altin : RENK.kagitAcik} stroke={RENK.murekkep} strokeWidth={3} />
          ))}
        </g>
      </svg>
      <div style={{ position: "absolute", left: x1, top: 220, transform: `translate(-50%, -50%) scale(${sy})`, opacity: ay,
        fontFamily: ANTON, fontSize: 48, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>2 YEARS</div>
      {[{ m: "FRACTURES", sc: sf, al: af, x: 1110 }, { m: "FALLS", sc: sd, al: ad, x: 1430 }].map((o) => (
        <div key={o.m} style={{ position: "absolute", left: o.x, top: 345, transform: `translate(-50%, -50%) scale(${o.sc})`, opacity: o.al,
          fontFamily: INTER }}>
          <Hap metin={o.m} renk={RENK.mercan} boyut={32} />
        </div>
      ))}
    </>
  );
};

export default S23;
