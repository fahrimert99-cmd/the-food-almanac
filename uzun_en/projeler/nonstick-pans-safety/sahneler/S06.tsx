// Sahne 6 — PTFE: kaygan yüzey, uzun ve kararlı molekül.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUzun = K(1, "long");
  const tKay = K(1, "slide");
  const p = eout(ilerle(t, tUzun, 1.4));
  const pOk = eout(ilerle(t, tKay, 0.9));
  // temsili uzun zincir
  const nokta = Array.from({ length: 13 }, (_, i) => [1240 + i * 48, 480 + (i % 2 ? -26 : 26)]);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [50, 45, 1760])}>
        <Etiket t={t} bas={K(0, "slippery surface")} capa={[940, 400]} konum={[1020, 150]} metin="SLIPPERY SURFACE" renk={RENK.altin} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M 500 760 Q 780 880 1080 790" fill="none" stroke={RENK.altin} strokeWidth={12} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pOk} opacity={pOk > 0 ? 1 : 0} />
          <polygon points="1118,775 1068,766 1086,812" fill={RENK.altin} opacity={pOk > 0.95 ? 1 : 0} />
        </svg>
        <Etiket t={t} bas={tKay + 0.2} capa={[820, 830]} konum={[1300, 900]} metin="EGGS SLIDE OFF" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "PTFE")} metin="PTFE" x={1540} y={200} boyut={150} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "itself")} metin="the nonstick coating itself" x={1540} y={295} hiza="orta" genislik={600} boyut={36} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {nokta.slice(0, Math.ceil(p * 13)).map(([x, y], i) => (
          <g key={i}>
            {i > 0 && <line x1={nokta[i - 1][0]} y1={nokta[i - 1][1]} x2={x} y2={y} stroke={RENK.lacivert} strokeWidth={9} />}
          </g>
        ))}
        {nokta.slice(0, Math.ceil(p * 13)).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill={i % 2 ? RENK.altin : RENK.lacivert} />)}
      </svg>
      <Not t={t} bas={tUzun + 0.4} metin="a very long, stable molecule" x={1528} y={540} hiza="orta" genislik={640} boyut={34} agirlik={800} />
      <Liste t={t} x={1270} y={630} boyut={36} aralik={76} isaret="onay" genislik={600}
        ogeler={[{ bas: K(1, "resists heat"), metin: "RESISTS HEAT" }, { bas: K(1, "most chemicals"), metin: "RESISTS MOST CHEMICALS" }]} />
    </>
  );
};

export default S06;
