// Sahne 48 — yumurta, humus, fasulye dolgusu; soğukta tut, sodyuma bak, dönüşümlü kullan.
import React from "react";
import { AdimAkisi, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(2, "Rotating");
  const chip = (bas: number, metin: string, renk: string, x: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 108, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, son - 0.2) }}>
        <Hap metin={metin} renk={renk} boyut={36} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "egg")} capa={[760, 500]} konum={[250, 320]} metin="EGG" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(0, "hummus")} capa={[1290, 420]} konum={[1665, 340]} metin="HUMMUS" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(0, "mashed beans")} capa={[1047, 485]} konum={[1610, 620]} metin="MASHED BEANS" renk={RENK.koyuYesil} boyut={32} />
      </Kamera>
      {chip(K(1, "chilled"), "KEEP CHILLED", RENK.lacivert, 660)}
      {chip(K(1, "check the sodium"), "CHECK THE SODIUM", RENK.mercan, 1180)}
      <div style={{ opacity: eout(ilerle(t, son, 0.3)) }}>
        <AdimAkisi t={t} x={960} y={108} boyut={34} numarali={false} adimlar={[
          { bas: son, metin: "EGG", renk: RENK.altin },
          { bas: K(2, "them"), metin: "HUMMUS", renk: RENK.yesil },
          { bas: K(2, "lunch"), metin: "BEANS", renk: RENK.koyuYesil },
        ]} />
      </div>
    </>
  );
};

export default S48;
