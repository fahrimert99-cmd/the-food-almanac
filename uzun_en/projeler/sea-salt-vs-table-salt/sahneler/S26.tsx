import React from "react";
import { ANTON, Hap, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap: merkez (x, y)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  ) : null;
};

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const adlar = [
    { m: "SEA SALT", x: 250, bas: K(0, "Sea salt") }, { m: "KOSHER SALT", x: 640, bas: K(0, "kosher") },
    { m: "PINK HIMALAYAN SALT", x: 1140, bas: K(0, "pink") }, { m: "FLEUR DE SEL", x: 1650, bas: K(0, "fleur") },
  ];
  const tPaket = K(1, "package"), tOku = K(2, "until you read");
  const uyari = eout(ilerle(t, K(0, "usually"), 0.5)) * sol(t, K(1, "Some") - 0.1);
  const paket = eout(ilerle(t, tPaket, 0.5)) * sol(t, K(2, "expensive") - 0.1);
  const [sc, al] = pop(t, tOku, 0.55);
  // büyüteç torbaların üzerinde gezer
  const bA = eout(ilerle(t, K(2, "expensive jar"), 0.5));
  const bx = 420 + 1100 * einout(ilerle(t, K(2, "expensive jar"), 3.6));
  const bant = (a: number, metin: string, renk: string) => a > 0 && (
    <div style={{ position: "absolute", left: 960, top: 170, transform: "translate(-50%, 0)", opacity: a, whiteSpace: "nowrap",
      fontFamily: ANTON, fontSize: 62, color: renk }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])} />
      {adlar.map((a) => <ZHap key={a.m} t={t} bas={a.bas} metin={a.m} x={a.x} y={120} renk={RENK.altin} />)}
      {bant(uyari, "USUALLY NOT IODIZED", RENK.mercan)}
      {bant(paket, "THE PACKAGE IS WHAT COUNTS", RENK.koyuYesil)}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: bA }}>
        <g transform={`translate(${bx} 610)`}>
          <line x1={75} y1={75} x2={165} y2={165} stroke={RENK.lacivert} strokeWidth={30} strokeLinecap="round" />
          <circle r={106} fill="#fff" fillOpacity={0.18} stroke={RENK.lacivert} strokeWidth={16} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 960, top: 880, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 36 }}>
        READ THE LABEL FOR IODINE
      </div>
    </>
  );
};

export default S26;
