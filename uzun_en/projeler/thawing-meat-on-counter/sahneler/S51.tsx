// Sahne 51 — eller, tabak, tezgâh sabunlu suyla; çiğ tavuk yıkanmaz.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Hap, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bit = c[1].bas - 0.25;
  const pP = eout(ilerle(t, c[1].bas - 0.1, 0.5));
  const [s1, a1] = pop(t, K(2, "ready to cook"), 0.5);
  const [s2, a2] = pop(t, K(2, "washing first"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "hands")} bitis={bit} capa={[660, 690]} konum={[430, 900]} metin="HANDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "plate")} bitis={bit} capa={[1390, 440]} konum={[1610, 250]} metin="PLATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "counter")} bitis={bit} capa={[1300, 880]} konum={[1620, 905]} metin="COUNTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "soap and water")} bitis={bit} capa={[790, 560]} konum={[1020, 160]} metin="SOAP + WATER" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 56, top: 48, opacity: eout(ilerle(t, K(0, "raw juices"), 0.4)) * sol(t, bit) }}>
        <Hap metin="STOP RAW JUICES SPREADING" renk={RENK.mercan} boyut={28} />
      </div>
      <Panel a={pP} taraf="sag" genislik={900} />
      <BaslikBlok t={t} bas={K(1, "skip rinsing")} satirlar={["DON'T RINSE", "RAW CHICKEN"]} x={1500} y={280} boyut={112} hiza="orta" />
      <Ikon t={t} bas={K(1, "raw chicken") + 0.2} ad="carpi" x={1500} y={530} boyut={130} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1500, top: 650, transform: `translate(-50%,0) scale(${s1})`, opacity: a1 }}>
        <Hap metin="CDC: READY TO COOK" renk={RENK.yesil} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1500, top: 750, transform: `translate(-50%,0) scale(${s2})`, opacity: a2 }}>
        <Hap metin="NO WASHING NEEDED" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S51;
