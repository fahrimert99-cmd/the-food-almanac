// Sahne 25 — üç yağ kaynağı, sırayla denenen diyetler.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSira = K(2, "in turn");
  const tKendi = K(2, "compared with themselves");
  const tNet = K(3, "see changes more clearly");
  const pOk = einout(ilerle(t, tSira, 1.4));
  const [s1, a1] = pop(t, tKendi, 0.5);
  const [s2, a2] = pop(t, tNet, 0.5);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "olive oil")} capa={[430, 690]} konum={[430, 865]} metin="OLIVE OIL" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "peanut oil")} capa={[950, 695]} konum={[950, 865]} metin="PEANUT OIL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "peanuts and")} capa={[1470, 690]} konum={[1470, 880]} metin="PEANUTS + BUTTER" renk={RENK.mercan} />
        {/* sırayla: bir kâseden diğerine oklar */}
        {t >= tSira && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            {[[470, 910], [990, 1430]].map(([a, b], i) => {
              const p = Math.max(0, Math.min(1, pOk * 2 - i));
              return (
                <g key={a} opacity={p > 0 ? 1 : 0}>
                  <path d={`M ${a} 300 Q ${(a + b) / 2} 190 ${b} 300`} fill="none" stroke={RENK.lacivert} strokeWidth={8}
                    strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                  {p >= 1 && <path d={`M ${b - 36} 292 L ${b} 300 L ${b - 6} 263`} fill="none" stroke={RENK.lacivert}
                    strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
                </g>
              );
            })}
          </svg>
        )}
      </Kamera>
      <Baslik t={t} bas={K(0, "unsaturated fat")} bitis={tSira - 0.2} metin="RICH IN UNSATURATED FAT" x={960} y={175} boyut={90}
        hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 960, top: 130, transform: `translate(-50%, 0) scale(${s1})`, opacity: a1 * sol(t, tNet - 0.2) }}>
        <Hap metin="SAME PERSON, EVERY DIET" renk={RENK.lacivert} boyut={34} />
      </div>
      <div style={{ position: "absolute", left: 960, top: 130, transform: `translate(-50%, 0) scale(${s2})`, opacity: a2 }}>
        <Hap metin="CHANGES SHOW MORE CLEARLY" renk={RENK.yesil} boyut={34} />
      </div>
    </>
  );
};

export default S25;
