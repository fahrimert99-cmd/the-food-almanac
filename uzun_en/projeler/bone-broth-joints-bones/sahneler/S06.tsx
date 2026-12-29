// Sahne 6: kolajen → jelatin; titreme miktarı söylemez.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, Panel, RENK, SP, ANTON, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [s1, a1] = pop(t, K(0, "collagen"), 0.5);
  const [s2, a2] = pop(t, K(0, "gelatin"), 0.5);
  const hap = (x: number, y: number, sc: number, al: number, metin: string, renk: string) => (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={36} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 0, 1800])}>
        <Etiket t={t} bas={K(1, "wobble")} bitis={c[2].bas - 0.1} capa={[1010, 330]} konum={[1680, 560]} metin="WOBBLY JELLY" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(1, "after a night") - 0.3, 0.6))} taraf="sag" genislik={470} />
      <Baslik t={t} bas={K(0, "gentle simmering")} bitis={c[1].bas - 0.1} metin="SLOW" x={70} y={190} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "gentle simmering") + 0.18} bitis={c[1].bas - 0.1} metin="SIMMER" x={70} y={290} boyut={84} renk={RENK.koyuYesil} />
      {hap(240, 450, s1, a1, "COLLAGEN", RENK.altin)}
      <div style={{ position: "absolute", left: 240, top: 545, transform: "translate(-50%, -50%)", opacity: a2, fontFamily: ANTON, fontSize: 70, color: RENK.altin }}>↓</div>
      {hap(240, 640, s2, a2, "GELATIN", RENK.yesil)}
      <Baslik t={t} bas={K(1, "after a night")} bitis={c[2].bas - 0.1} metin="AFTER A NIGHT" x={1720} y={730} boyut={50} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "refrigerator")} bitis={c[2].bas - 0.1} metin="IN THE FRIDGE" x={1720} y={800} boyut={50} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(2, "there")} ad="onay" x={1720} y={360} />
      <Baslik t={t} bas={K(2, "there")} metin="GELATIN: THERE" x={1720} y={470} boyut={52} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(2, "how much")} ad="soru" x={1720} y={640} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "how much")} metin="HOW MUCH?" x={1720} y={755} boyut={72} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S06;
