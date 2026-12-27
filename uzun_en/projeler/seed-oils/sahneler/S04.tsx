import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Kanal tanıtımı → "seed oils" ne demek
const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const sozler = MARKA.filigran.split(" ");
  const ad = [sozler.slice(0, -1).join(" "), sozler[sozler.length - 1]];
  const gec = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 30, 1790])}>
        <Etiket t={t} bas={K(1, "seed oils")} capa={[360, 600]} konum={[260, 400]} metin="SEEDS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "oils.")} capa={[1090, 440]} konum={[1500, 400]} metin="THEIR OIL" renk={RENK.altin} />
      </Kamera>
      {ad.map((m, i) => (
        <Baslik key={m} t={t} bas={K(0, "The Food") + i * 0.2} bitis={gec} metin={m} x={70} y={180 + i * 105} boyut={92}
          renk={i ? RENK.koyuYesil : RENK.lacivert} />
      ))}
      <Baslik t={t} bas={K(1, "what people")} metin="WHAT PEOPLE MEAN BY" x={70} y={130} boyut={52} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "seed oils")} metin="SEED OILS" x={70} y={240} boyut={116} renk={RENK.koyuYesil} />
    </>
  );
};

export default S04;
