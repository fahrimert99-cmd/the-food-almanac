// Sahne 47 — böbrek hastalığı uyarısı: atılım, birikim, ritim.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, random, sol } from "../kutuphane";

const RITIM = "M0 70 H90 l15 -50 l18 85 l15 -35 H250 l12 -35 l16 60 l12 -25 H330 l18 -60 l20 100 l16 -40 H600";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const zayif = K(2, "Weakened") - 0.1;
  const biriken = K(2, "build");
  const ciz = eout(ilerle(t, K(2, "disturb"), 1.0));
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        <Etiket t={t} bas={K(1, "Healthy")} bitis={zayif} capa={[300, 380]} konum={[330, 140]} metin="HEALTHY KIDNEYS" renk={RENK.yesil} boyut={32} />
        {t < zayif && (
          <Parcaciklar t={t} bas={K(1, "flush")} kaynak={[380, 560]} hedef={[640, 960]} adet={20} aralik={0.08} omur={1.2} kavis={60} yayilma={160} boyut={9} renk={RENK.altin} />
        )}
        <Etiket t={t} bas={K(2, "Weakened")} capa={[870, 290]} konum={[760, 130]} metin="WEAKENED KIDNEYS" renk={RENK.mercan} boyut={32} />
        {/* biriken magnezyum noktaları */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 40 }, (_, i) => {
            const a = eout(ilerle(t, biriken + i * 0.05, 0.4));
            const sag = i % 2 === 1;
            const r = Math.sqrt(random(`r${i}`)), q = random(`q${i}`) * Math.PI * 2;
            return <circle key={i} cx={(sag ? 800 : 310) + Math.cos(q) * r * (sag ? 100 : 130)} cy={(sag ? 360 : 530) + Math.sin(q) * r * (sag ? 140 : 200)}
              r={11} fill={RENK.altin} stroke="#fff" strokeWidth={3} opacity={a} />;
          })}
        </svg>
      </Kamera>
      <Panel a={1} genislik={880} opak={0.9} />
      <BaslikBlok t={t} bas={K(0, "Kidney")} satirlar={["KIDNEY", "DISEASE?"]} x={1850} y={230} boyut={130} hiza="sag" />
      <Not t={t} bas={K(0, "warning")} metin="the big warning" x={1850} y={470} hiza="sag" genislik={600} boyut={40} />
      <Not t={t} bas={K(2, "may not")} metin="magnesium can build up to dangerous levels" x={1850} y={560} hiza="sag" genislik={560} boyut={34} agirlik={800} />
      <svg width={600} height={150} style={{ position: "absolute", left: 1250, top: 670, opacity: (t >= K(2, "disturb") ? 1 : 0) * sol(t, 1e9) }}>
        <path d={RITIM} fill="none" stroke={RENK.mercan} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ciz} />
      </svg>
      <Not t={t} bas={K(2, "heartbeat")} metin="ASK YOUR DOCTOR FIRST" x={1850} y={860} hiza="sag" genislik={600} boyut={40} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S47;
