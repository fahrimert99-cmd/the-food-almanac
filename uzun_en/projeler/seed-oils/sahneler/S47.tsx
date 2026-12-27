// Sahne 47: evde fırınla, yağı tekrar tekrar kullanma
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKiz = K(0, "fried"), tKarar = K(0, "own decision"), tFirin = K(1, "Bake"), tEv = K(1, "at home");
  const tTaze = K(1, "fresh oil"), tSakla = K(1, "instead of saving");
  const [s1, a1] = pop(t, tKarar, 0.5);
  const [s2, a2] = pop(t, tSakla, 0.5);
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 25, 1800])}>
        <Etiket t={t} bas={tFirin + 0.2} capa={[1330, 560]} konum={[1700, 330]} metin="ROAST" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={tTaze} capa={[665, 825]} konum={[260, 850]} metin="FRESH OIL" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={tKiz} bitis={tFirin - 0.15} metin="FRIED & PACKAGED FOODS" x={960} y={80} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 138, opacity: a1 * sol(t, tFirin - 0.15), transform: `translateX(-50%) scale(${s1})`, whiteSpace: "nowrap" }}>
        <Hap metin="A SEPARATE DECISION" renk={RENK.altin} boyut={30} />
      </div>
      <Baslik t={t} bas={tFirin} metin="BAKE OR ROAST" x={960} y={72} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tEv} metin="more often at home" x={960} y={142} boyut={36} renk={RENK.lacivert} hiza="orta" font="inter" />
      <div style={{ position: "absolute", left: 1530, top: 860, opacity: a2, transform: `translate(-50%, 0) scale(${s2})`, whiteSpace: "nowrap" }}>
        <Hap metin="DON'T REUSE FRYING OIL" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S47;
