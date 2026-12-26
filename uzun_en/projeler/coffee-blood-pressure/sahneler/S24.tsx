// Sahne 24 — iki hafta daha: bir grup günde 5 fincan hazır kahve, diğeri hiç.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Görselde fincan sayısı 5 değil; sayıyı bu simgeler gösterir.
const Fincan: React.FC<{ t: number; bas: number; x: number }> = ({ t, bas, x }) => {
  const [sc, al] = pop(t, bas, 0.45);
  return (
    <g transform={`translate(${x} 500) scale(${sc})`} opacity={al}>
      <path d="M22 -20 C48 -22 48 16 18 16" fill="none" stroke={RENK.murekkep} strokeWidth={6} />
      <path d="M-30 -30 H28 C28 16 14 30 -1 30 C-16 30 -30 16 -30 -30 Z" fill="#FCF8EC" stroke={RENK.murekkep} strokeWidth={5} />
      <ellipse cx={-1} cy={-30} rx={29} ry={8} fill="#6B4226" stroke={RENK.murekkep} strokeWidth={4} />
    </g>
  );
};

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const bes = K(0, "five cups");
  const [sc, al] = pop(t, K(0, "while the others"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1820])}>
        <Etiket t={t} bas={K(0, "instant coffee")} capa={[430, 420]} konum={[430, 165]} metin="INSTANT COFFEE" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Not t={t} bas={K(0, "two more weeks")} metin="TWO MORE WEEKS" x={1590} y={105} hiza="orta" boyut={34} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={bes} satirlar={b.satirlar} x={1590} y={230} boyut={110} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1, 2, 3, 4].map((i) => <Fincan key={i} t={t} bas={bes + i * 0.14} x={1420 + i * 90} />)}
      </svg>
      <VurguRozet t={t} bas={K(0, "300")} vurgu="≈300 MG" not="caffeine a day" x={1600} y={580} genislik={440} boyut={96} />
      <div style={{ position: "absolute", left: 1600, top: 815, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="OTHERS: NO COFFEE" renk={RENK.mercan} boyut={34} />
      </div>
    </>
  );
};

export default S24;
