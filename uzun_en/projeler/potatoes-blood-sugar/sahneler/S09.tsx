// Sahne 9 — glisemik indeks: patates + referans şeker, sağda başlık ve temsili karşılaştırma.
import React from "react";
import { Baslik, BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGI = K(0, "glycemic"), tHi = K(2, "higher"), tBig = K(2, "bigger");
  const pH = eout(ilerle(t, tHi, 0.6)), p1 = eout(ilerle(t, tHi + 0.1, 0.7)), p2 = eout(ilerle(t, tBig, 0.7));
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 40, 1800])}>
        <Etiket t={t} bas={K(1, "a food")} capa={[330, 640]} konum={[250, 250]} metin="A FOOD" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "reference")} capa={[780, 780]} konum={[900, 915]} metin="REFERENCE: PURE GLUCOSE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tGI - 0.05} satirlar={s.meta.baslik!.satirlar} x={1450} y={220} boyut={130} hiza="orta" />
      <Not t={t} bas={K(1, "how much")} metin={s.meta.baslik!.not!} x={1450} y={462} hiza="orta" genislik={760} boyut={36} />
      {pH > 0 && (
        <>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g opacity={pH}>
              <line x1={1180} x2={1720} y1={850} y2={850} stroke={RENK.murekkep} strokeWidth={4} />
              <rect x={1250} y={850 - 110 * p1} width={150} height={110 * p1} rx={10} fill={RENK.yesil} />
              <rect x={1500} y={850 - 250 * p2} width={150} height={250 * p2} rx={10} fill={RENK.mercan} />
            </g>
          </svg>
          <Baslik t={t} bas={tHi} metin="LOWER" x={1325} y={890} boyut={42} renk={RENK.lacivert} hiza="orta" />
          <Baslik t={t} bas={tBig} metin="HIGHER" x={1575} y={890} boyut={42} renk={RENK.mercan} hiza="orta" />
          <div style={{ position: "absolute", left: 1180, top: 548, opacity: pH, fontFamily: INTER, fontWeight: 800, fontSize: 24,
            letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </>
      )}
    </>
  );
};

export default S09;
