// Sahne 21 — önce bekletmek çoğunda işe yaradı; marulda sirke/limon soğuk sudan iyi değildi.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "But on lettuce");
  const [sc, al] = pop(t, K(0, "not on broccoli"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "cold tap water")} capa={[390, 640]} konum={[390, 400]} metin="COLD TAP WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "vinegar")} capa={[965, 640]} konum={[965, 400]} metin="VINEGAR SOAK" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "lemon")} capa={[1420, 640]} konum={[1440, 350]} metin="LEMON SOAK" renk={RENK.altin} />
      </Kamera>
      <AdimAkisi t={t} x={960} y={210} boyut={44} adimlar={[
        { bas: K(0, "Soaking"), metin: "SOAK", renk: RENK.yesil },
        { bas: K(0, "rinsing"), metin: "RINSE", renk: RENK.koyuYesil },
      ].map((a) => ({ ...a, bas: t >= t2 - 0.1 ? 1e9 : a.bas }))} />
      <div style={{ position: "absolute", left: 960, top: 310, transform: `translate(-50%, -50%) scale(${sc})`,
        opacity: al * sol(t, t2 - 0.4) }}>
        <Hap metin="BUT NOT ON BROCCOLI" renk={RENK.mercan} boyut={30} />
      </div>
      <Baslik t={t} bas={t2} metin="ON LETTUCE" x={960} y={140} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "no better")} vurgu="NO BETTER" not="than cold tap water" x={960} y={820} boyut={68} genislik={520} />
    </>
  );
};

export default S21;
