// Sahne 21 — tek örnek panik sebebi değil; "doğal" saf demek değil; raflar farklı olabilir.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tRaf = K(2, "Australian");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={tRaf} capa={[780, 800]} konum={[370, 870]} metin="AUSTRALIAN SHOP SAMPLES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "One sample")} metin="ONE SAMPLE:" x={60} y={250} boyut={72} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not a reason")} metin="NO PANIC" x={60} y={350} boyut={96} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "natural")} metin="NATURAL" x={1860} y={250} boyut={96} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "does not")} metin="NOT ALWAYS PURER" x={1860} y={355} boyut={60} hiza="sag" renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "American")} metin="U.S. SHELVES" x={1860} y={730} boyut={64} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "may differ")} metin="MAY DIFFER" x={1860} y={815} boyut={64} hiza="sag" renk={RENK.altin} />
    </>
  );
};

export default S21;
