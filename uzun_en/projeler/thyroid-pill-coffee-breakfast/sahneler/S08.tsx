// Sahne 8 — TSH testi: beyinden tiroide giden sinyal.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const BEYIN: [number, number] = [600, 300];
const TIROIT: [number, number] = [612, 850];
// sinyal yolu (kare Bezier)
const nokta = (u: number): [number, number] => [
  (1 - u) ** 2 * BEYIN[0] + 2 * (1 - u) * u * 420 + u * u * TIROIT[0],
  (1 - u) ** 2 * BEYIN[1] + 2 * (1 - u) * u * 590 + u * u * TIROIT[1],
];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTest = K(0, "blood test"), tSinyal = K(1, "signal"), tSor = K(1, "asks");
  const tAz = K(2, "too little"), tArt = K(2, "tends to rise");
  const tKal = K(3, "calcium"), tDemir = K(3, "iron"), tUzun = K(3, "longer gap"), tKahve = K(3, "coffee");
  const p = eout(ilerle(t, tSinyal, 1.2));
  const yol = Array.from({ length: 41 }, (_, i) => nokta((i / 40) * p).join(",")).join(" ");
  const panel = eout(ilerle(t, tTest - 0.2, 0.6));
  const [sa, aa] = pop(t, tAz, 0.5);
  const [sb, ab] = pop(t, tArt, 0.5);
  const cik = sol(t, K(3, "Later") - 0.35);
  const kutu = (metin: string, renk: string, y: number, sc: number, al: number) => (
    <div style={{ position: "absolute", left: 1450, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al * cik, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, padding: "16px 34px", fontFamily: INTER,
      fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        {p > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <polyline points={yol} fill="none" stroke={RENK.altin} strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" />
            <circle cx={BEYIN[0]} cy={BEYIN[1]} r={16} fill={RENK.altin} stroke="#fff" strokeWidth={4} />
            {t > tSor && [0, 1, 2].map((i) => {
              const u = ((t - tSor) / 1.8 + i / 3) % 1;
              const [x, y] = nokta(u);
              return <circle key={i} cx={x} cy={y} r={13} fill={t > tArt ? RENK.mercan : RENK.altin} stroke="#fff" strokeWidth={3} />;
            })}
          </svg>
        )}
        <Etiket t={t} bas={tSinyal} capa={BEYIN} konum={[900, 170]} metin="BRAIN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "thyroid")} capa={TIROIT} konum={[960, 790]} metin="THYROID" renk={RENK.mercan} />
      </Kamera>
      <Panel a={panel * 0.6} genislik={880} />
      <Baslik t={t} bas={tTest} metin="THE TSH TEST" x={1450} y={180} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tSinyal} bitis={tAz - 0.2} metin="a signal from the brain" x={1450} y={270} hiza="orta" genislik={700} />
      {kutu("LESS MEDICINE IN", RENK.lacivert, 400, sa, aa)}
      {ab * cik > 0 && (
        <div style={{ position: "absolute", left: 1450, top: 500, transform: "translateX(-50%)", opacity: ab * cik, fontSize: 60,
          fontFamily: INTER, fontWeight: 800, color: RENK.altin }}>↓</div>
      )}
      {kutu("TSH SIGNAL RISES ↑", RENK.mercan, 600, sb, ab)}
      <Not t={t} bas={tArt + 0.4} bitis={K(3, "Later") - 0.35} metin="higher often means too little hormone" x={1450} y={740} hiza="orta"
        genislik={700} boyut={30} />
      <Not t={t} bas={K(3, "Later")} metin="LATER: A LONGER GAP" x={1450} y={340} hiza="orta" genislik={700} boyut={40} agirlik={800} />
      <Liste t={t} x={1200} y={460} aralik={110} boyut={44} isaret="nokta" genislik={600}
        ogeler={[{ bas: tKal, metin: "CALCIUM", renk: RENK.mercan }, { bas: tDemir, metin: "IRON", renk: RENK.mercan }]} />
      <Not t={t} bas={tUzun} metin="need much longer than" x={1450} y={700} hiza="orta" genislik={700} />
      <Baslik t={t} bas={tKahve} metin="COFFEE" x={1450} y={810} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S08;
