// Sahne 25 — sandalyeden kalkma testi ve kas kazancı.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, INTER, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop,
  kagit } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKas = K(0, "gained");
  const tYok = K(1, "no exercise");
  const [sc, al] = pop(t, tYok, 0.5);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [40, 70, 1760])}>
        {/* kadrandaki sahte yazı ve rakamlar: boş kadran + ibre yeniden çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={858} cy={786} rx={65} ry={67} fill="#F7F6F1" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={858 + 53 * Math.sin(a)} y1={786 - 54 * Math.cos(a)} x2={858 + 63 * Math.sin(a)}
              y2={786 - 65 * Math.cos(a)} stroke="#33302c" strokeWidth={3.5} />;
          })}
          <line x1={858} y1={786} x2={892} y2={744} stroke="#222" strokeWidth={6} strokeLinecap="round" />
          <circle cx={858} cy={786} r={8} fill="#222" />
        </svg>
        <Etiket renk={RENK.koyuYesil} t={t} bas={K(0, "stood up")} metin="CHAIR STAND" capa={[500, 550]} konum={[830, 230]} />
      </Kamera>
      <AbsoluteFill style={{ background: `linear-gradient(to right, ${kagit(0)} 55%, ${kagit(0.8)} 68%)` }} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "a chair")} metin="CHAIR TEST" x={1480} y={170} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "about a second")} vurgu="≈1 sec" not="faster than the control drink" x={1480} y={270}
        genislik={560} boyut={130} renk={RENK.yesil} />
      <VurguRozet t={t} bas={tKas} vurgu="≈6 oz" not="more muscle in arms and legs" x={1480} y={540}
        genislik={560} boyut={130} />
      {al > 0 && (
        <>
          <Ikon t={t} bas={tYok} ad="carpi" x={1230} y={870} boyut={84} zemin={RENK.mercan} />
          <div style={{ position: "absolute", left: 1295, top: 838, transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap",
            background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "13px 30px", fontFamily: INTER,
            fontWeight: 800, fontSize: 32, letterSpacing: 1.5 }}>NO EXERCISE PROGRAM</div>
        </>
      )}
    </>
  );
};

export default S25;
