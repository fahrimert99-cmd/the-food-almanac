// Sahne 27 — bir standart içki: bira, şarap, distile. Masanın sert kenarı görsel rengine eritilir.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, Ikon } from "../kutuphane";

const ZEMIN = (a: number) => `rgba(253,253,252,${a})`;

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <div style={{ position: "absolute", left: 960, top: 660, width: 960, height: 420,
          background: `linear-gradient(to right, ${ZEMIN(0)} 0px, ${ZEMIN(1)} 165px, ${ZEMIN(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "12")} capa={[430, 640]} konum={[330, 990 - 100]} metin="BEER · 12 OZ" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "5 ounces")} capa={[765, 450]} konum={[1010, 290]} metin="WINE · 5 OZ" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(1, "one and a half")} capa={[820, 820]} konum={[1140, 720]} metin="SPIRITS · 1.5 OZ" renk={RENK.lacivert} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "one drink") - 0.2} metin={b.satirlar[0]} x={1560} y={190} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "United States")} metin="IN THE UNITED STATES" genislik={520} x={1560} y={270} boyut={32} renk={RENK.koyuYesil} hiza="orta" agirlik={800} />
      <VurguRozet t={t} bas={K(1, "spirits")} vurgu={b.vurgu!} not={b.not} x={1560} y={350} genislik={420} boyut={140} />
      <Ikon t={t} bas={K(2, "Home pours")} ad="uyari" x={1560} y={720} zemin={RENK.mercan} />
      <Not t={t} bas={K(2, "Home pours") + 0.1} metin="HOME POURS:" x={1560} y={786} boyut={34} hiza="orta" agirlik={800} />
      <Baslik t={t} bas={K(2, "larger")} metin="OFTEN LARGER" x={1560} y={885} boyut={72} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S27;
