// Sahne 16 — 13 çalışma grubu: aynı örüntü, kızartma öne çıkıyor.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        {/* masanın sağdaki keskin kenarı yumuşatılır */}
        <div style={{ position: "absolute", left: 1070, top: 750, width: 90, height: 330,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 60px, ${kagit(1)})` }} />
        <Etiket t={t} bas={K(2, "fried")} capa={[740, 870]} konum={[940, 690]} metin="FRIED" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "13") - 0.05} metin={s.meta.baslik!.satirlar[0]} x={1420} y={200} boyut={140} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "four continents")} metin="from four continents" x={1420} y={290} hiza="orta" genislik={700} />
      <Not t={t} bas={K(0, "half")} metin="more than half a million people" x={1420} y={342} hiza="orta" genislik={700} agirlik={800} />
      <Baslik t={t} bas={K(1, "pattern")} metin="SAME PATTERN" x={1420} y={465} boyut={60} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "16 percent") - 0.05} vurgu="+16%" not="fried potatoes" x={1240} y={560} genislik={320} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "3 percent") - 0.05} vurgu="+3%" not="all potatoes" x={1620} y={560} genislik={320} />
    </>
  );
};

export default S16;
