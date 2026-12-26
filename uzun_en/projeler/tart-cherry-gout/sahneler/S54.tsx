// Sahne 54 — umut verici ama kanıtlanmadı: üç madde.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { bas: K(0, "did not lower"), ikon: "carpi" as const, renk: RENK.mercan, ust: "TART CHERRY CONCENTRATE", alt: "Did not lower uric acid" },
    { bas: K(1, "Sleep results"), ikon: "soru" as const, renk: RENK.altin, ust: "SLEEP RESULTS", alt: "Hopeful but tiny" },
    { bas: K(1, "juice brings"), ikon: "uyari" as const, renk: RENK.lacivert, ust: "JUICE", alt: "Brings real sugar" },
  ];
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1820])}>
        <Etiket t={t} bas={K(1, "Sleep")} capa={[470, 170]} konum={[780, 170]} metin="SLEEP" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "real sugar")} capa={[560, 500]} konum={[830, 440]} metin="SUGAR" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "hopeful")} satirlar={s.meta.baslik!.satirlar} x={1420} y={170} boyut={104} hiza="orta" />
      {satirlar.map((o, i) => {
        const p = eout(ilerle(t, o.bas, 0.5));
        const y = 420 + i * 160;
        return (
          <React.Fragment key={o.ust}>
            <Ikon t={t} bas={o.bas} ad={o.ikon} x={1140} y={y + 62} boyut={86} zemin={o.renk} />
            <div style={{ position: "absolute", left: 1210, top: y, width: 640, height: 124, boxSizing: "border-box", opacity: p,
              transform: `translateX(${(1 - p) * 40}px)`, background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 22,
              padding: "16px 28px", boxShadow: "0 8px 22px rgba(48,40,34,0.14)", fontFamily: INTER }}>
              <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.altin }}>{o.ust}</div>
              <div style={{ fontWeight: 800, fontSize: 40, color: RENK.lacivert }}>{o.alt}</div>
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S54;
