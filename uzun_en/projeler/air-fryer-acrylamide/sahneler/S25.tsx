// Sahne 25 — adil özet: daha az yapabilir ama kendiliğinden değil; süre, sıcaklık, renk, patates.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// görseldeki bozuk rakamlı kadranın yerine temiz kadran
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={1338} cy={699} rx={108} ry={113} fill="#f7f5ee" stroke="#4a463f" strokeWidth={3} />
    {Array.from({ length: 60 }, (_, i) => {
      const a = (i / 60) * Math.PI * 2, r = i % 5 ? 0.9 : 0.8;
      return <line key={i} x1={1338 + Math.sin(a) * 100 * r} y1={699 - Math.cos(a) * 105 * r} x2={1338 + Math.sin(a) * 100}
        y2={699 - Math.cos(a) * 105} stroke="#2b2925" strokeWidth={i % 5 ? 2 : 4.5} />;
    })}
    <line x1={1338} y1={699} x2={1292} y2={620} stroke="#a8392b" strokeWidth={5} strokeLinecap="round" />
    <line x1={1338} y1={699} x2={1370} y2={770} stroke="#2b2925" strokeWidth={6} strokeLinecap="round" />
    <circle cx={1338} cy={699} r={11} fill="#3a3631" />
  </svg>
);

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c1 = c[2].bas - 0.2, c3 = c[3].bas - 0.2;
  const pL = eout(ilerle(t, c[2].bas - 0.3, 0.6)) * sol(t, c3);
  const [sn, an] = pop(t, K(1, "not do so"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [30, 30, 1860], [110, 80, 1720])}>
        <Kadran />
        <Etiket t={t} bas={K(3, "particular machines")} capa={[640, 560]} konum={[390, 420]} metin="PARTICULAR MACHINES" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "settings")} capa={[1400, 620]} konum={[1640, 560]} metin="SETTINGS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fair summary")} bitis={c1} metin="THE FAIR" x={60} y={300} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "summary")} bitis={c1} metin="SUMMARY" x={60} y={408} boyut={100} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "less acrylamide")} bitis={c1} metin="CAN MAKE LESS" x={1860} y={300} boyut={68} renk={RENK.koyuYesil} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 370, transform: `scale(${sn})`, opacity: an * sol(t, c1), background: "#FCF8EC",
        border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30,
        color: RENK.mercan, whiteSpace: "nowrap" }}>NOT AUTOMATICALLY</div>
      <Panel a={pL} taraf="sol" genislik={620} />
      <Liste t={t} x={60} y={290} aralik={112} boyut={44} genislik={520} ogeler={[
        { bas: K(2, "Time"), metin: "TIME", bitis: c3 },
        { bas: K(2, "temperature"), metin: "TEMPERATURE", bitis: c3 },
        { bas: K(2, "color"), metin: "COLOR", bitis: c3 },
        { bas: K(2, "potato itself"), metin: "THE POTATO", bitis: c3 },
      ]} />
      <Baslik t={t} bas={K(3, "small laboratory")} metin="SMALL LAB TESTS" x={1860} y={170} boyut={64} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(3, "your own kitchen")} metin="YOUR KITCHEN" x={1860} y={255} boyut={64} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={K(3, "may differ")} metin="MAY DIFFER" x={1860} y={340} boyut={64} renk={RENK.koyuYesil} hiza="sag" />
    </>
  );
};

export default S25;
