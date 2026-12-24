// Sahne 34 — yalnızca sekiz deneme, sonuçlar dağınık; hafıza testi demans ölçüsü değil.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const DAGILIM = [-150, 90, -40, 170, -105, 30, 135, -10]; // temsili

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSekiz = K(0, "eight"), tDegis = K(0, "varied"), tTest = K(1, "memory tests"), tDem = K(1, "not measures");
  const kart = eout(ilerle(t, tSekiz - 0.4, 0.5));
  const d = eout(ilerle(t, tDegis, 1.2));
  const ilk = sol(t, tTest - 0.35, 0.3);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1820])} />
      <div style={{ position: "absolute", left: 1100, top: 100, width: 760, height: 830, borderRadius: 30, opacity: kart,
        background: "rgba(252,248,236,0.97)", border: `3px solid ${RENK.lacivert}`, boxShadow: "0 18px 40px rgba(20,14,8,0.35)" }} />
      <BaslikBlok t={t} bas={tSekiz - 0.3} satirlar={s.meta.baslik!.satirlar} x={1480} y={205} boyut={96} hiza="orta" />
      <div style={{ opacity: ilk }}>
        <Not t={t} bas={tSekiz} metin="ONLY 8 TRIALS" x={1480} y={405} hiza="orta" boyut={44} agirlik={800} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={1480} x2={1480} y1={510} y2={810} stroke={RENK.lacivert} strokeWidth={3} strokeDasharray="10 10" opacity={d * 0.6} />
          {DAGILIM.map((dx, i) => {
            const [r, a] = pop(t, tSekiz + i * 0.08, 0.4);
            const x = 1480 + dx * d * 1.6, y = 525 + i * 38;
            return <circle key={i} cx={x} cy={y} r={15 * r} opacity={a} fill={RENK.altin} stroke={RENK.lacivert} strokeWidth={3} />;
          })}
        </svg>
        <Not t={t} bas={tDegis} metin="Older adults: results varied widely" x={1480} y={830} hiza="orta" genislik={700} boyut={30} agirlik={800} />
        <Not t={t} bas={tDegis} metin="ILLUSTRATIVE" x={1480} y={878} hiza="orta" boyut={20} renk={RENK.gri} />
      </div>
      <Ikon t={t} bas={tTest} ad="onay" x={1220} y={530} boyut={96} />
      <Not t={t} bas={tTest} metin="MEMORY TESTS" x={1300} y={505} boyut={42} agirlik={800} />
      <Ikon t={t} bas={tDem} ad="carpi" x={1220} y={700} boyut={96} zemin={RENK.mercan} />
      <Not t={t} bas={tDem} metin="NOT MEASURES" x={1300} y={650} boyut={42} agirlik={800} renk={RENK.mercan} />
      <Not t={t} bas={tDem + 0.4} metin="OF DEMENTIA" x={1300} y={706} boyut={42} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S34;
