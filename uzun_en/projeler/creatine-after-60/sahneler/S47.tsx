// Sahne 47 — sade kreatin monohidrat seçin.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [20, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "most studied form")} capa={[470, 305]} konum={[500, 160]} metin="MOST STUDIED" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "plain")} metin={b.satirlar[0]} x={1430} y={270} boyut={150} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "monohydrate")} metin={b.satirlar[1]} x={1430} y={430} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={1430} y={620} boyut={34} numarali={false} adimlar={[{ bas: K(1, "fancier versions"), metin: "FANCIER VERSIONS", renk: RENK.mercan }]} />
      <Ikon t={t} bas={K(1, "haven't been shown")} ad="soru" x={1145} y={620} zemin={RENK.mercan} boyut={76} />
      <Not t={t} bas={K(1, "work better")} metin="not shown to work better" x={1430} y={685} hiza="orta" boyut={36} genislik={600} />
    </>
  );
};

export default S47;
