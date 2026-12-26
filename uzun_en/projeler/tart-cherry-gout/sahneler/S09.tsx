// Sahne 9: risk etkenleri. Alttaki sahte yazı kamera penceresiyle dışarıda.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRisk = K(1, "Kidney disease"), tSor = K(2, "ask your doctor"), tDur = K(2, "don't stop");
  const sol1 = [{ bas: K(0, "age"), metin: "OLDER AGE" }, { bas: K(0, "women"), metin: "AFTER MENOPAUSE" }];
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [60, 0, 1800], [120, 20, 1700])} />
      <Panel a={eout(ilerle(t, 0.3, 0.6))} taraf="sol" genislik={680} />
      <Baslik t={t} bas={K(0, "more common") - 0.2} metin="MORE COMMON" x={70} y={290} boyut={76} renk={RENK.lacivert} />
      {sol1.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.metin} style={{ position: "absolute", left: 70, top: 370 + i * 90, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
            <Hap metin={o.metin} renk={RENK.altin} boyut={34} />
          </div>
        );
      })}
      <Panel a={eout(ilerle(t, tRisk - 0.3, 0.6))} genislik={720} />
      <Baslik t={t} bas={tRisk - 0.1} bitis={tSor - 0.2} metin="CAN RAISE RISK" x={1300} y={250} boyut={72} renk={RENK.koyuYesil} />
      <Liste t={t} x={1300} y={330} boyut={34} aralik={90} genislik={580} isaret="nokta" ogeler={[
        { bas: tRisk, metin: "KIDNEY DISEASE" },
        { bas: K(1, "extra weight"), metin: "EXTRA WEIGHT" },
        { bas: K(1, "alcohol"), metin: "ALCOHOL" },
        { bas: K(1, "water pills"), metin: "SOME WATER PILLS" },
      ].map((o) => ({ ...o, renk: RENK.mercan, bitis: tSor - 0.2 }))} />
      <Ikon t={t} bas={tSor} ad="soru" x={1570} y={300} boyut={120} zemin={RENK.koyuYesil} />
      <Baslik t={t} bas={tSor} metin="ASK YOUR DOCTOR" x={1570} y={430} boyut={68} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1570, top: 540, transform: "translateX(-50%)", opacity: eout(ilerle(t, tDur, 0.4)) * sol(t, 1e9) }}>
        <Hap metin="DON'T STOP ON YOUR OWN" renk={RENK.mercan} boyut={28} />
      </div>
    </>
  );
};

export default S09;
