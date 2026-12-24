// Sahne 41 — böbrek hastalığında: önce böbrek doktoruna sor.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1780])}>
        <Etiket t={t} bas={K(0, "kidney patients")} capa={[660, 330]} konum={[380, 250]} metin="KIDNEY PATIENTS" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "American Kidney Fund")} bitis={K(1, "If you have") - 0.2} metin="AMERICAN KIDNEY FUND" x={1240} y={330} boyut={32} renk={RENK.altin} agirlik={800} />
      <Baslik t={t} bas={K(0, "isn't enough data")} bitis={K(1, "If you have") - 0.2} metin="NOT ENOUGH" x={1234} y={440} boyut={106} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "data")} bitis={K(1, "If you have") - 0.2} metin="DATA YET" x={1234} y={562} boyut={106} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "kidney disease")} metin={s.meta.baslik!.satirlar[0]} x={1234} y={400} boyut={88} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "don't start")} metin={s.meta.baslik!.satirlar[1]} x={1234} y={516} boyut={112} renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "kidney doctor")} ad="onay" x={1282} y={664} boyut={84} />
      <Not t={t} bas={K(1, "kidney doctor")} metin="KIDNEY DOCTOR AGREES FIRST" x={1344} y={645} boyut={28} agirlik={800} />
    </>
  );
};

export default S41;
