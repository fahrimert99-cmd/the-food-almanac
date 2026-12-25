// Sahne 8 — tip 2 diyabet: insüline yanıt azalır, şeker kanda kalır (temsili şema).
import React from "react";
import { BaslikBlok, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYanit = K(1, "stops responding"), tIns = K(1, "insulin"), tTasi = K(1, "moves sugar"), tYuksek = K(1, "stays high");
  const a = eout(ilerle(t, tYanit - 0.2, 0.5));
  const [si, ai] = pop(t, tIns, 0.5);
  const [sx, ax] = pop(t, tIns + 0.5, 0.5);
  const [sy, ay] = pop(t, tYuksek, 0.5);
  const yazi = (boyut: number, renk: string) => ({ fontFamily: INTER, fontWeight: 800, fontSize: boyut, fill: renk, letterSpacing: 2 });
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])} />
      <BaslikBlok t={t} bas={K(0, "Type")} satirlar={s.meta.baslik!.satirlar} x={1860} y={180} boyut={96} hiza="sag" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={a}>
          <rect x={1310} y={400} width={550} height={180} rx={80} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={4} />
          <text x={1585} y={465} textAnchor="middle" style={yazi(30, RENK.lacivert)}>BODY CELL</text>
          <text x={1585} y={530} textAnchor="middle" style={yazi(26, RENK.mercan)}>RESPONDS LESS</text>
          <rect x={1310} y={710} width={550} height={130} rx={40} fill={RENK.mercan} fillOpacity={0.16} stroke={RENK.mercan} strokeWidth={4} />
          <text x={1330} y={694} style={yazi(26, RENK.mercan)}>BLOOD</text>
          <text x={1860} y={880} textAnchor="end" style={yazi(20, RENK.gri)}>ILLUSTRATIVE</text>
        </g>
        {Array.from({ length: 24 }, (_, i) => {
          const [sc, al] = pop(t, tTasi + i * 0.11, 0.4);
          const x = 1345 + (i % 8) * 68 + random(`x${i}`) * 14;
          const y = 737 + Math.floor(i / 8) * 37 + Math.sin(t * 2 + i) * 4;
          return <circle key={i} cx={x} cy={y} r={14 * sc} fill={RENK.altin} stroke="#fff" strokeWidth={3} opacity={al} />;
        })}
        <g transform={`translate(1385 620) scale(${si})`} opacity={ai}>
          <rect x={-85} y={-32} width={170} height={64} rx={32} fill={RENK.lacivert} />
          <text textAnchor="middle" y={10} style={yazi(28, "#fff")}>INSULIN</text>
        </g>
        <g transform={`translate(1700 620) scale(${sx})`} opacity={ax}>
          <circle r={38} fill={RENK.mercan} />
          <path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 1585, top: 915, transform: `translate(-50%, -50%) scale(${sy})`, opacity: ay, background: RENK.mercan,
        color: "#fff", borderRadius: 999, padding: "8px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, whiteSpace: "nowrap" }}>
        BLOOD SUGAR STAYS HIGH
      </div>
    </>
  );
};

export default S08;
