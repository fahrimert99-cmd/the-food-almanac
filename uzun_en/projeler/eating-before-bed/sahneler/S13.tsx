// Sahne 13 — küçük çalışma: 8 hasta; yaş, A1C ve insülin bilgisi ölçüm cihazının ekranında.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSekiz = K(0, "eight");
  const satir = [
    { bas: K(1, "71"), ust: "AVERAGE AGE", deger: "71" },
    { bas: K(1, "A 1 C"), ust: "AVERAGE A1C", deger: "7.6%" },
    { bas: K(1, "none of them"), ust: "INSULIN USERS", deger: "NONE" },
  ];
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1830])}>
        {/* cihaz ekranı (eğik) */}
        <div style={{ position: "absolute", left: 1225, top: 262, width: 350, height: 300, transform: "rotate(8deg)",
          display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, textAlign: "center" }}>
          {satir.map((o) => {
            const [sc, al] = pop(t, o.bas, 0.5);
            return (
              <div key={o.ust} style={{ opacity: al, transform: `scale(${sc})` }}>
                <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 21, letterSpacing: 2, color: RENK.lacivert }}>{o.ust}</div>
                <div style={{ fontFamily: ANTON, fontSize: 58, lineHeight: 1.1, color: RENK.koyuYesil }}>{o.deger}</div>
              </div>
            );
          })}
        </div>
      </Kamera>
      <Baslik t={t} bas={K(0, "tiny")} metin="A TINY STUDY" x={70} y={125} boyut={84} renk={RENK.lacivert} />
      {/* sekiz hasta simgesi */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 8 }, (_, i) => {
          const [sc, al] = pop(t, tSekiz + i * 0.07, 0.4);
          const x = 105 + i * 76, y = 232;
          return (
            <g key={i} opacity={al} transform={`translate(${x} ${y}) scale(${sc})`} fill={RENK.lacivert}>
              <circle cx={0} cy={-24} r={15} />
              <path d="M -27 30 C -27 -16 27 -16 27 30 Z" />
            </g>
          );
        })}
      </svg>
      <Baslik t={t} bas={K(0, "patients")} metin="8 patients" x={710} y={235} boyut={38} font="inter" agirlik={800} renk={RENK.altin} />
    </>
  );
};

export default S13;
