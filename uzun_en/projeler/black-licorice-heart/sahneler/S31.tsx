// Sahne 31 — 50 g bile yetti.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const haplar = [
    { bas: K(0, "two weeks"), metin: "FOR 2 WEEKS", renk: RENK.lacivert },
    { bas: K(0, "raise blood pressure"), metin: "BLOOD PRESSURE ↑", renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "amount of candy")} capa={[560, 760]} konum={[1180, 885]} metin="NOT A HEROIC AMOUNT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Even")} satirlar={b.satirlar} x={1850} y={220} boyut={100} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "50 grams")} vurgu={b.vurgu!} not="a day · under 2 ounces" x={1520} y={400} genislik={460} boyut={130} />
      {haplar.map((h, i) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 1520, top: 640 + i * 88, transform: `translateX(-50%) scale(${sc})`, opacity: al,
            background: RENK.kagitAcik, border: `3px solid ${h.renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
            fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>{h.metin}</div>
        );
      })}
    </>
  );
};

export default S31;
