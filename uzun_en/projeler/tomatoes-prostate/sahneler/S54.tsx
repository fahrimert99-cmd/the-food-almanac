// Sahne 54 — FDA değerlendirmesi ve likopen hapları; domates ortada açık kalır.
import React from "react";
import { Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHap = K(0, "lycopene pills");
  const [sc, al] = pop(t, tHap, 0.55);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [50, 28, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "evidence")} capa={[820, 420]} konum={[560, 170]} metin="TOMATO" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "very limited")} vurgu="VERY LIMITED" not="the FDA's view of the evidence" x={1590} y={150} genislik={520} boyut={82} renk={RENK.mercan} />
      {/* çizim: iki hap kapsülü */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: al }}>
        {[[1665, 480, -28], [1745, 590, 22]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${sc})`}>
            <rect x={-105} y={-40} width={210} height={80} rx={40} fill="#FCF8EC" />
            <path d="M 0 -40 L -65 -40 A 40 40 0 0 0 -65 40 L 0 40 Z" fill={RENK.mercan} />
            <rect x={-105} y={-40} width={210} height={80} rx={40} fill="none" stroke={RENK.murekkep} strokeWidth={5} />
            <line x1={0} y1={-40} x2={0} y2={40} stroke={RENK.murekkep} strokeWidth={4} />
          </g>
        ))}
      </svg>
      <Ikon t={t} bas={K(0, "not been")} ad="carpi" x={1825} y={470} boyut={96} zemin={RENK.mercan} />
      <Not t={t} bas={tHap} metin="LYCOPENE PILLS" x={1710} y={690} hiza="orta" genislik={460} boyut={40} agirlik={800} />
      <Not t={t} bas={K(0, "not been")} metin="not shown to prevent it" x={1710} y={755} hiza="orta" genislik={460} boyut={30} />
    </>
  );
};

export default S54;
