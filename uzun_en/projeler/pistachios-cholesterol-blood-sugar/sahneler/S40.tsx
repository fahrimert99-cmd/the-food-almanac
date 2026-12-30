// Sahne 40 — çapraz tasarım: herkes iki atıştırmayı da dener.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const pOk = eout(ilerle(t, K(1, "random order"), 0.9));
  const [sc, al] = pop(t, K(1, "own comparison") - 0.6, 0.5);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Etiket t={t} bas={K(1, "both snacks")} capa={[440, 500]} konum={[330, 300]} metin="PISTACHIOS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "both snacks") + 0.3} capa={[1450, 470]} konum={[1570, 300]} metin="CARB SNACK" renk={RENK.altin} boyut={32} />
        {pOk > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} fill="none" stroke={RENK.lacivert} strokeWidth={9} strokeLinecap="round">
            {/* iki tabak arasında yer değiştirme okları */}
            <path d="M 560 310 Q 860 190 1330 305" pathLength={1} strokeDasharray={`${pOk} 1`} />
            <path d="M 1350 780 Q 1080 930 570 782" pathLength={1} strokeDasharray={`${pOk} 1`} />
            {pOk > 0.95 && <path d="M 1290 272 L 1334 306 L 1282 322" />}
            {pOk > 0.95 && <path d="M 612 768 L 566 781 L 598 818" />}
          </svg>
        )}
      </Kamera>
      <Baslik t={t} bas={K(0, "crossover")} metin="CROSSOVER DESIGN" x={960} y={120} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 880, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="EACH PERSON = OWN COMPARISON" renk={RENK.altin} boyut={34} />
      </div>
    </>
  );
};

export default S40;
