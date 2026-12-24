// Sahne 36 — iki dürüst not: finansman ve kolesterol sonucu yok.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const CX = 788, CY = 692;

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 24, 1840])}>
        {/* kronometre kadranındaki bozuk rakamlar temiz kadranla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={CX} cy={CY} r={130} fill="#f8f8f0" />
          {Array.from({ length: 60 }, (_, i) => (
            <line key={i} x1={CX} x2={CX} y1={CY - 124} y2={CY - (i % 5 ? 114 : 102)} stroke="#2a2a2e" strokeWidth={i % 5 ? 2 : 4}
              transform={`rotate(${i * 6} ${CX} ${CY})`} />
          ))}
          <line x1={CX} y1={CY + 22} x2={CX} y2={CY - 98} stroke="#24242a" strokeWidth={5} strokeLinecap="round"
            transform={`rotate(${36 + t * 6} ${CX} ${CY})`} />
          <circle cx={CX} cy={CY} r={11} fill="#8d8d90" stroke="#24242a" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(1, "peanut industry")} capa={[510, 330]} konum={[950, 250]} metin="PEANUT BUTTER" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Two honest")} metin={s.meta.baslik?.satirlar[0] ?? "THE FINE PRINT"} x={1160} y={300} boyut={100}
        renk={RENK.koyuYesil} />
      <Liste t={t} x={1165} y={470} boyut={36} aralik={130} genislik={720} ogeler={[
        { bas: K(1, "industry group funded"), metin: "Funded by a peanut industry group", renk: RENK.altin },
        { bas: K(1, "no cholesterol"), metin: "No cholesterol results reported", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S36;
